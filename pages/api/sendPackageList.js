// /pages/api/sendPackageList.js
//
// The log package calculator's "Send me the list" button posts here.
// It works the package out again from the visitor's choices (the numbers the
// browser sent are never trusted), then emails the line-by-line list:
//   - to the visitor, when they gave an email address that looks real
//   - to Jeff's inbox and the backup inbox, always
// Nothing is saved anywhere else.
import { Resend } from 'resend';
import imageUrlBuilder from '@sanity/image-url';
import { sanityClient } from '@/utils/cms/sanityConnection';
import { clientConfig } from '@/utils/email-configuration/client-config/clientConfig';
import PackageListEmail from '@/components/lib/emails/PackageListEmail';
import { figurePackage } from '@/utils/calculator/figurePackage';
import { PRICES_AS_OF } from '@/data/calculator/prices';

const resend = new Resend(process.env.RESEND_API_KEY);
const builder = imageUrlBuilder(sanityClient);

async function getBranding() {
	try {
		const settings = await sanityClient.fetch(`*[_type == "siteSettings"][0]{ emailLogo }`);
		if (settings?.emailLogo) {
			return {
				...clientConfig.branding,
				logoUrl: builder.image(settings.emailLogo).width(840).url(),
			};
		}
	} catch (err) {
		console.error('Error fetching email logo from Sanity:', err);
	}
	return clientConfig.branding;
}

const looksLikeEmail = (value) => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(value);

// Same rule as the contact form: greet by first name only when the name box
// holds a plain name.
const safeFirstName = (name) => {
	const full = String(name || '').trim().replace(/\s+/g, ' ');
	if (!/^\p{L}[\p{L} .'\u2019-]{0,59}$/u.test(full)) return '';
	const words = full.split(' ');
	if (words.length > 4) return '';
	return /^\p{L}[\p{L}'\u2019-]{0,24}$/u.test(words[0]) ? words[0] : '';
};

// One line of plain text, trimmed and cut to a sensible length.
const clean = (value, max) =>
	String(value ?? '')
		.replace(/\s+/g, ' ')
		.trim()
		.slice(0, max);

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

	const body = req.body && typeof req.body === 'object' ? req.body : {};

	// Honeypot: real visitors never see or fill this box. Jeff still gets the
	// list, marked as possible spam, in case a real person is caught. Nothing
	// is mailed to the address a suspected robot typed.
	const isPossibleSpam = Boolean(body.website);

	const who = {
		name: clean(body.name, 100),
		email: clean(body.email, 200),
		phone: clean(body.phone, 40),
		where: clean(body.where, 120),
	};
	if (!looksLikeEmail(who.email)) who.email = '';

	if (!who.name || (!who.email && !who.phone)) {
		return res.status(400).json({
			success: false,
			message: 'Please give your name and an email or a phone number.',
		});
	}

	const input = body.input && typeof body.input === 'object' && !Array.isArray(body.input) ? body.input : {};
	const result = figurePackage(input);

	const timestamp = new Intl.DateTimeFormat('en-US', {
		timeZone: 'America/Chicago',
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		hour12: true,
	}).format(new Date());

	const branding = await getBranding();
	const ballpark = Math.round(result.grandTotal).toLocaleString('en-US');
	const subject = `Calculator list for ${who.name}: $${ballpark}`;

	const forJeff = {
		from: `${clientConfig.branding.name} Website <forms@classicloghomes.biz>`,
		...(who.email && { replyTo: who.email }),
		subject: isPossibleSpam ? `[Possible spam] ${subject}` : subject,
		react: (
			<PackageListEmail
				branding={branding}
				forJeff
				who={who}
				result={result}
				pricesAsOf={PRICES_AS_OF}
				timestamp={timestamp}
			/>
		),
	};

	const inboxes = [process.env.CLIENT_EMAIL, process.env.BACKUP_EMAIL].filter(Boolean);
	const results = await Promise.all(
		inboxes.map((to, i) =>
			sendEmail(i === 0 ? 'Calculator list email' : 'Backup calculator list email', { ...forJeff, to }),
		),
	);
	const jeffGotIt = results.some(Boolean);

	// The visitor's copy. Apart from a checked first name, nothing they typed
	// is in it.
	let emailed = false;
	if (who.email && !isPossibleSpam) {
		emailed = await sendEmail('Calculator list to visitor', {
			from: `${clientConfig.branding.name} <forms@classicloghomes.biz>`,
			to: who.email,
			...(looksLikeEmail(clientConfig.branding.contactInfo.email || '') && {
				replyTo: clientConfig.branding.contactInfo.email,
			}),
			subject: `Your log package ballpark from ${clientConfig.branding.name}`,
			react: (
				<PackageListEmail
					branding={branding}
					firstName={safeFirstName(who.name)}
					result={result}
					pricesAsOf={PRICES_AS_OF}
				/>
			),
		});
	}

	if (!jeffGotIt && !emailed) {
		return res.status(502).json({ success: false, message: 'The list could not be emailed.' });
	}

	return res.status(200).json({ success: true, emailed });
}
