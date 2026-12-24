// /emails/PackageListEmail.jsx
//
// The line-by-line list from the log package calculator.
// One layout, two readers:
//   - the visitor's copy (forJeff = false). Like the contact form's thank-you,
//     it repeats nothing the visitor typed except a checked first name, so the
//     site can't be used to mail someone an ad. Every other word and number is
//     worked out on the server from the calculator's own price table.
//   - Jeff's copy (forJeff = true), which adds who asked and how to reach them.
import { Heading, Text, Link, Hr, Section, Row, Column } from '@react-email/components';
import { EmailLayout } from './EmailLayout';
import { previewBranding } from './previewData';

const DEFAULT_WEBSITE = 'https://www.classicloghomes.biz';

const dollars = (n, cents = true) =>
	Number(n).toLocaleString('en-US', {
		style: 'currency',
		currency: 'USD',
		minimumFractionDigits: cents ? 2 : 0,
		maximumFractionDigits: cents ? 2 : 0,
	});

const LineGroup = ({ title, lines, total, colors }) => (
	<Section style={groupBox(colors)}>
		<Text style={groupHeading}>{title}</Text>
		{lines.map((line) => (
			<Row key={line.key} style={lineRow}>
				<Column style={lineLeft}>
					<Text style={lineLabel(colors)}>{line.label}</Text>
					<Text style={lineDetail(colors)}>{line.detail}</Text>
					<Text style={lineQty(colors)}>
						{Number(line.qty).toLocaleString('en-US')} {line.unit} x {dollars(line.price)}
					</Text>
				</Column>
				<Column style={lineRight}>
					<Text style={lineTotal(colors)}>{dollars(line.total)}</Text>
				</Column>
			</Row>
		))}
		<Row>
			<Column style={lineLeft}>
				<Text style={groupTotal(colors)}>{title} total</Text>
			</Column>
			<Column style={lineRight}>
				<Text style={{ ...groupTotal(colors), textAlign: 'right' }}>{dollars(total)}</Text>
			</Column>
		</Row>
	</Section>
);

export default function PackageListEmail({
	branding = previewBranding,
	forJeff = false,
	firstName = '',
	who = {},
	result,
	pricesAsOf = '',
	timestamp = '',
}) {
	const { colors, contactInfo, name: businessName } = branding;
	const phone = contactInfo.phone;
	const phoneDigits = phone.replace(/\D/g, '');
	const website = contactInfo.website || DEFAULT_WEBSITE;
	const websiteLabel = website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
	const calculatorUrl = `${website.replace(/\/$/, '')}/log-home-package-calculator`;
	const { plan, input, basic, options, basicTotal, optionsTotal, grandTotal } = result;
	const size = `${input.width} ft x ${input.length} ft, ${input.height} ft walls, ${plan.pitch}/12 roof`;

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
		<EmailLayout
			branding={branding}
			previewText={`Log package ballpark: ${dollars(grandTotal, false)}`}
			footer={footer}
		>
			<Text style={eyebrow(colors)}>{forJeff ? 'Calculator List Requested' : 'Your Log Package Ballpark'}</Text>
			<Heading style={heading(colors)}>
				{forJeff
					? `${who.name || 'A visitor'} asked for a calculator list`
					: firstName
						? `Here is your list, ${firstName}`
						: 'Here is your list'}
			</Heading>

			{forJeff ? (
				<Section style={whoBox(colors)}>
					<Text style={whoLine(colors)}>
						<strong>Name:</strong> {who.name || 'Not provided'}
					</Text>
					<Text style={whoLine(colors)}>
						<strong>Email:</strong>{' '}
						{who.email ? (
							<Link href={`mailto:${who.email}`} style={inlineLink(colors)}>
								{who.email}
							</Link>
						) : (
							'Not provided'
						)}
					</Text>
					<Text style={whoLine(colors)}>
						<strong>Phone:</strong>{' '}
						{who.phone ? (
							<Link href={`tel:${who.phone}`} style={inlineLink(colors)}>
								{who.phone}
							</Link>
						) : (
							'Not provided'
						)}
					</Text>
					<Text style={whoLine(colors)}>
						<strong>Building where:</strong> {who.where || 'Not provided'}
					</Text>
					<Text style={{ ...whoLine(colors), margin: 0 }}>
						<strong>Sent:</strong> {timestamp}
					</Text>
				</Section>
			) : (
				<Text style={paragraph(colors)}>
					This is the line-by-line list from the log package calculator: every piece, the footage and the price
					of each. Jeff has a copy too, so he can answer questions about your numbers.
				</Text>
			)}

			<Section style={totalBox(colors)}>
				<Text style={totalLabel}>Ballpark total</Text>
				<Text style={totalNumber}>{dollars(grandTotal)}</Text>
				<Text style={totalDetail}>{plan.logWords}</Text>
				<Text style={totalDetail}>{size}</Text>
			</Section>

			<LineGroup title='Log package' lines={basic} total={basicTotal} colors={colors} />
			{options.length > 0 && (
				<LineGroup title='What goes with it' lines={options} total={optionsTotal} colors={colors} />
			)}

			<Text style={smallPrint(colors)}>
				A ballpark for the log package only, at {pricesAsOf} prices. Windows and doors are not taken out of the wall
				footage; that covers waste. Not included: shipping, labor, foundation, subfloor, roof system, interior
				framed walls, windows, doors and plans. For an exact price, send Jeff your plan.
			</Text>

			<Hr style={divider} />

			{forJeff ? (
				<Text style={paragraph(colors)}>
					{who.email
						? 'Reply to this email to answer them. They were sent the same list.'
						: 'They gave no email address, so they were not sent a copy. The list opened on their screen.'}
				</Text>
			) : (
				<>
					<Text style={paragraph(colors)}>
						To talk it over, reply to this email, or text or call{' '}
						<Link href={`tel:${phoneDigits}`} style={inlineLink(colors)}>
							{phone}
						</Link>
						. Text is usually quickest.
					</Text>
					<Text style={paragraph(colors)}>
						To try other sizes and logs, the calculator is here:{' '}
						<Link href={calculatorUrl} style={inlineLink(colors)}>
							{calculatorUrl.replace(/^https?:\/\/(www\.)?/, '')}
						</Link>
					</Text>
					<Text style={signoff(colors)}>
						Jeff Glaza
						<br />
						Classic Log Homes, Inc.
					</Text>
				</>
			)}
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

const whoBox = (colors) => ({
	backgroundColor: colors.surface,
	border: '1px solid #e5e7eb',
	borderRadius: '8px',
	padding: '16px 20px',
	margin: '0 0 20px',
});

const whoLine = (colors) => ({
	color: colors.text,
	fontSize: '14px',
	lineHeight: 1.5,
	margin: '0 0 6px',
});

const totalBox = (colors) => ({
	backgroundColor: colors.text,
	borderRadius: '8px',
	padding: '20px 24px',
	margin: '0 0 20px',
});

const totalLabel = {
	color: '#CFA240',
	fontSize: '12px',
	fontWeight: 700,
	textTransform: 'uppercase',
	letterSpacing: '0.08em',
	margin: '0 0 4px',
};

const totalNumber = {
	color: '#FFF8E3',
	fontSize: '34px',
	fontWeight: 700,
	lineHeight: 1.1,
	margin: '0 0 8px',
};

const totalDetail = {
	color: '#FFF8E3',
	fontSize: '13px',
	lineHeight: 1.5,
	margin: 0,
};

const groupBox = (colors) => ({
	backgroundColor: colors.surface,
	border: '1px solid #e5e7eb',
	borderRadius: '8px',
	padding: '20px 20px 12px',
	margin: '0 0 20px',
});

const groupHeading = {
	fontWeight: 600,
	color: '#6b7280',
	margin: '0 0 12px',
	fontSize: '13px',
	textTransform: 'uppercase',
	letterSpacing: '0.05em',
};

const lineRow = { borderBottom: '1px solid #e5e7eb' };
const lineLeft = { verticalAlign: 'top', paddingRight: '12px' };
const lineRight = { verticalAlign: 'top', width: '104px', textAlign: 'right' };

const lineLabel = (colors) => ({
	color: colors.text,
	fontSize: '14px',
	fontWeight: 700,
	margin: '10px 0 2px',
});

const lineDetail = (colors) => ({
	color: colors.text,
	fontSize: '13px',
	lineHeight: 1.45,
	margin: '0 0 2px',
});

const lineQty = (colors) => ({
	color: colors.accent,
	fontSize: '13px',
	fontWeight: 600,
	margin: '0 0 10px',
});

const lineTotal = (colors) => ({
	color: colors.text,
	fontSize: '14px',
	fontWeight: 700,
	textAlign: 'right',
	margin: '10px 0 0',
});

const groupTotal = (colors) => ({
	color: colors.text,
	fontSize: '14px',
	fontWeight: 700,
	margin: '10px 0',
});

const smallPrint = (colors) => ({
	color: colors.textMuted,
	fontSize: '12px',
	lineHeight: 1.5,
	margin: '0 0 8px',
});

const divider = {
	borderColor: '#e5e7eb',
	margin: '20px 0',
};

const inlineLink = (colors) => ({
	color: colors.accent,
	textDecoration: 'underline',
	fontWeight: 600,
});

const signoff = (colors) => ({
	color: colors.text,
	lineHeight: 1.6,
	fontSize: '15px',
	margin: '8px 0 0',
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
