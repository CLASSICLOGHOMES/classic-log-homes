// /emails/EmailLayout.js
import { Html, Head, Preview, Body, Container, Section, Img, Text } from '@react-email/components';

// Shared shell for every client's transactional emails.
// Per-client look is driven entirely by the `branding` object (colors, logo, name) —
// this file itself should never need to change between clients.
export function EmailLayout({ branding, previewText, footer, children }) {
	const { colors, logoUrl, name } = branding;

	return (
		<Html>
			<Head />
			{previewText && <Preview>{previewText}</Preview>}
			<Body style={outerBody}>
				<Container style={container}>
					<Section style={topBar(colors)}>
						<Text style={topBarSpacer}>&nbsp;</Text>
					</Section>

					<Section style={header(colors)}>
						<Img src={logoUrl} alt={`${name} Logo`} width='420' style={logo} />
					</Section>

					<Section style={body(colors)}>{children}</Section>

					<Section style={footerWrap(colors)}>{footer}</Section>
				</Container>
			</Body>
		</Html>
	);
}

const outerBody = {
	backgroundColor: '#f3f4f6',
	margin: 0,
	padding: '24px 0',
	fontFamily:
		"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
};

const container = {
	maxWidth: '600px',
	margin: '0 auto',
	backgroundColor: '#ffffff',
	border: '1px solid #e5e7eb',
	borderRadius: '8px',
	overflow: 'hidden',
};

const header = (colors) => ({
	backgroundColor: colors.surface || colors.background,
	padding: '32px 24px',
	textAlign: 'center',
	borderBottom: '1px solid #e5e7eb',
});

const topBar = (colors) => ({
	backgroundColor: colors.accent,
	padding: 0,
});

const topBarSpacer = {
	margin: 0,
	fontSize: '1px',
	lineHeight: '4px',
};

// The logo picture has a cream background of its own (so it still reads in
// a mail program's dark mode), and the header behind it is the same cream.
// The width is given twice on purpose: Outlook only obeys the one on the tag.
const logo = { width: '100%', maxWidth: '420px', height: 'auto', margin: '0 auto' };

const body = (colors) => ({
	backgroundColor: colors.background,
	padding: '32px 24px',
	color: colors.text,
});

const footerWrap = (colors) => ({
	backgroundColor: colors.background,
	padding: '24px',
	textAlign: 'center',
});
