// /pages/api/submitContactForm.js
import { Resend } from 'resend';
import imageUrlBuilder from '@sanity/image-url';
import { sanityClient } from '@/utils/cms/sanityConnection';
import { clientConfig } from '@/utils/email-configuration/client-config/clientConfig';
import ClientNotificationEmail from '@/components/lib/emails/ClientNotificationEmail';
import AutoResponseEmail from '@/components/lib/emails/AutoResponseEmail';

const resend = new Resend(process.env.RESEND_API_KEY);
const builder = imageUrlBuilder(sanityClient);

async function getBranding() {
	try {
		const settings = await sanityClient.fetch(
			`*[_type == "siteSettings"][0]{ emailLogo }`,
		);

		if (settings?.emailLogo) {
			return {
				...clientConfig.branding,
				// The logo is a wide eagle-and-name band. It shows 420 wide in the
				// email, so ask for twice that to keep the lettering sharp.
				logoUrl: builder.image(settings.emailLogo).width(840).url(),
			};
		}
	} catch (err) {
		console.error('Error fetching email logo from Sanity:', err);
	}

	// No emailLogo set in the CMS, or the fetch failed — use the hardcoded default
	return clientConfig.branding;
}

// Shown to the visitor when no copy of their message could be emailed.
const SEND_FAILED_MESSAGE = `Sorry, your message didn't go through. Please text or call Jeff at ${clientConfig.branding.contactInfo.phone}.`;

const looksLikeEmail = (value) =>
	/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(value);

// The thank-you email greets the visitor by first name only when the whole
// name box looks like a plain name (letters, up to four words). Anything else
// typed there (a link, a sales pitch) is left out, so the site can't be used
// to mail someone's ad.
const safeFirstName = (name) => {
	const full = String(name || '').trim().replace(/\s+/g, ' ');
	if (!/^\p{L}[\p{L} .'\u2019-]{0,59}$/u.test(full)) return '';
	const words = full.split(' ');
	if (words.length > 4) return '';
	return /^\p{L}[\p{L}'\u2019-]{0,24}$/u.test(words[0]) ? words[0] : '';
};

// Sends one email and reports whether the email service accepted it.
async function sendEmail(label, email) {
	try {
		const { error } = await resend.emails.send(email);
		if (error) {
			console.error(`${label} failed to send:`, error);
			return false;
		}
		return true;
	} catch (err) {
		console.error(`${label} failed to send:`, err);
		return false;
	}
}

export default async function handler(req, res) {
	if (req.method !== 'POST') {
		res.setHeader('Allow', ['POST']);
		return res.status(405).end(`Method ${req.method} Not Allowed`);
	}

	const body = req.body || {};

	// Honeypot check — real visitors never see or fill this field. The message
	// is still emailed, marked as possible spam, in case a real person is caught.
	const isPossibleSpam = Boolean(body.website);

	const requiredFields = clientConfig.formFields.filter((f) => f.required);
	const missingFields = requiredFields.filter((f) => !body[f.name]);

	if (missingFields.length > 0 && !isPossibleSpam) {
		return res.status(400).json({
			success: false,
			message: `Missing required fields: ${missingFields.map((f) => f.label).join(', ')}`,
		});
	}

	const formData = {};
	clientConfig.formFields.forEach((field) => {
		const value = body[field.name];
		formData[field.name] = value ? String(value).trim() : 'Not provided';
	});

	const timestamp = new Intl.DateTimeFormat('en-US', {
		timeZone: 'America/Chicago',
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
		hour12: true,
	}).format(new Date());

	const branding = await getBranding();

	// Email subjects can't contain line breaks.
	const nameForSubject = formData.name.replace(/\s+/g, ' ').slice(0, 100);
	const subject = clientConfig.messaging.clientEmailSubject(nameForSubject);

	const notification = {
		from: `${clientConfig.branding.name} Website <forms@classicloghomes.biz>`,
		// A mistyped email address would make the email service refuse the whole
		// message, so only set reply-to when it looks valid.
		...(looksLikeEmail(formData.email) && { replyTo: formData.email }),
		subject: isPossibleSpam ? `[Possible spam] ${subject}` : subject,
		react: (
			<ClientNotificationEmail
				branding={branding}
				fields={clientConfig.formFields}
				formData={formData}
				timestamp={timestamp}
			/>
		),
	};

	// The inquiry goes to the main inbox and a backup inbox as two separate
	// emails. Submissions are not saved anywhere else.
	const inboxes = [process.env.CLIENT_EMAIL, process.env.BACKUP_EMAIL].filter(
		Boolean,
	);

	const results = await Promise.all(
		inboxes.map((to, i) =>
			sendEmail(i === 0 ? 'Inquiry email' : 'Backup inquiry email', {
				...notification,
				to,
			}),
		),
	);

	// Only tell the visitor it was sent if at least one inbox got it.
	if (!results.some(Boolean)) {
		return res.status(502).json({
			success: false,
			message: SEND_FAILED_MESSAGE,
		});
	}

	if (
		clientConfig.features?.autoResponseEmail &&
		!isPossibleSpam &&
		looksLikeEmail(formData.email)
	) {
		// A thank-you to the visitor. If it fails, their inquiry has still
		// reached the inboxes above, so the visitor is not shown an error.
		await sendEmail('Thank-you email to visitor', {
			from: `${clientConfig.branding.name} <forms@classicloghomes.biz>`,
			to: formData.email,
			...(looksLikeEmail(clientConfig.branding.contactInfo.email || '') && {
				replyTo: clientConfig.branding.contactInfo.email,
			}),
			subject: clientConfig.messaging.autoResponseSubject,
			react: (
				<AutoResponseEmail
					branding={branding}
					messaging={clientConfig.messaging}
					firstName={safeFirstName(formData.name)}
				/>
			),
		});
	}

	return res
		.status(200)
		.json({ success: true, message: 'Form submitted successfully' });
}
