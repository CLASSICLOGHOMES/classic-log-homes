// /emails/AutoResponseEmail.jsx
//
// The short thank-you sent to a visitor after they fill out the contact form,
// so they have the phone number and website in their inbox.
//
// On purpose, this email does NOT repeat anything the visitor typed. If it
// did, a spammer could enter someone else's email address plus an ad as the
// "message" and have this site mail the ad for them. The only visitor text
// used is a first name, and only when it has been checked to look like a
// plain name (see submitContactForm.js).
import { Heading, Text, Link, Hr } from '@react-email/components';
import { EmailLayout } from './EmailLayout';
import { previewBranding, previewMessaging } from './previewData';

const DEFAULT_WEBSITE = 'https://www.classicloghomes.biz';

export default function AutoResponseEmail({
	branding = previewBranding,
	messaging = previewMessaging,
	firstName = 'Sarah',
}) {
	const { colors, contactInfo, name: businessName } = branding;
	const phone = contactInfo.phone;
	const phoneDigits = phone.replace(/\D/g, '');
	const website = contactInfo.website || DEFAULT_WEBSITE;
	const websiteLabel = website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
	const greeting = messaging.autoResponseGreeting(firstName);

	const footer = (
		<Text style={footerText(colors)}>
			{businessName}
			<br />
			<Link href={`tel:${phoneDigits}`} style={footerLink(colors)}>
				{phone}
			</Link>
			{'  |  '}
			<Link href={website} style={footerLink(colors)}>
				{websiteLabel}
			</Link>
		</Text>
	);

	return (
		<EmailLayout branding={branding} previewText={greeting} footer={footer}>
			<Text style={eyebrow(colors)}>Message Received</Text>
			<Heading style={heading(colors)}>{greeting}</Heading>

			<Text style={paragraph(colors)}>{messaging.autoResponseBody}</Text>

			<Text style={paragraph(colors)}>
				For a faster answer, text or call{' '}
				<Link href={`tel:${phoneDigits}`} style={inlineLink(colors)}>
					{phone}
				</Link>
				. Text is usually quickest.
			</Text>

			<Text style={paragraph(colors)}>
				Floor plans and how the log packages work are on the website:{' '}
				<Link href={website} style={inlineLink(colors)}>
					{websiteLabel}
				</Link>
			</Text>

			<Hr style={divider} />

			<Text style={{ ...paragraph(colors), margin: 0 }}>
				{messaging.autoResponseClosing.map((line, i) => (
					<span key={line}>
						{i > 0 && <br />}
						{i === 0 ? <strong>{line}</strong> : line}
					</span>
				))}
			</Text>
		</EmailLayout>
	);
}

const eyebrow = (colors) => ({
	color: colors.accent,
	fontSize: '12px',
	fontWeight: 700,
	textTransform: 'uppercase',
	letterSpacing: '0.08em',
	margin: '0 0 8px',
});

const heading = (colors) => ({
	color: colors.text,
	margin: '0 0 16px',
	fontSize: '24px',
	fontWeight: 600,
	lineHeight: 1.3,
});

const paragraph = (colors) => ({
	color: colors.text,
	lineHeight: 1.6,
	fontSize: '15px',
	margin: '0 0 16px',
});

const divider = {
	borderColor: '#e5e7eb',
	margin: '24px 0',
};

const inlineLink = (colors) => ({
	color: colors.accent,
	textDecoration: 'underline',
	fontWeight: 600,
});

const footerText = (colors) => ({
	margin: 0,
	color: colors.text,
	fontSize: '14px',
	lineHeight: 1.6,
});

const footerLink = (colors) => ({
	color: colors.accent,
	textDecoration: 'underline',
	fontWeight: 600,
});
