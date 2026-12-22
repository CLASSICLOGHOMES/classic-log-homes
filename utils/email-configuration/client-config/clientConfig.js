// /utils/email-configuration/client-config/clientConfig.js
export const clientConfig = {
	branding: {
		name: 'Classic Log Homes',
		logoUrl:
			'https://cdn.sanity.io/images/jeiwl3td/production/9ab1df5a3433b9ef05c6d30940a366cc57c85eb7-900x150.png',
		colors: {
			background: '#fcfaf2',
			surface: '#FFF8E3',
			accent: '#704D02',
			text: '#1E1E1E',
			textMuted: '#8A7E72',
		},
		contactInfo: {
			phone: '(715) 887-2550',
			email: process.env.CLIENT_EMAIL,
			website: 'https://www.classicloghomes.biz',
		},
	},

	features: {
		// Sends the visitor a short thank-you with the phone number and website
		// after they fill out the contact form. It is skipped for suspected spam
		// and for email addresses that don't look real. Set to false to turn off.
		autoResponseEmail: true,
	},

	formFields: [
		{ name: 'name', label: 'Name', required: true, type: 'text' },
		{ name: 'phoneNumber', label: 'Phone Number', required: true, type: 'tel' },
		{ name: 'email', label: 'Email', required: true, type: 'email' },
		{ name: 'floorPlan', label: 'Floor Plan', required: false, type: 'select' },
		{
			name: 'description',
			label: 'Project Details',
			required: true,
			type: 'textarea',
		},
		{
			name: 'projectType',
			label: 'Project Type',
			required: true,
			type: 'radio',
			options: [
				{ value: 'owner_builder', label: "I'm an owner-builder" },
				{ value: 'contractor', label: "I'm a contractor" },
				{ value: 'unsure', label: 'Still figuring it out' },
			],
		},
	],

	messaging: {
		clientEmailSubject: (name) => `New Website Inquiry from ${name}`,
		// Wording of the thank-you email sent to the visitor. Nothing the visitor
		// typed is repeated back, apart from a checked first name in the greeting.
		autoResponseSubject: 'Thanks for contacting Classic Log Homes',
		autoResponseGreeting: (firstName) =>
			firstName ? `Thanks for reaching out, ${firstName}!` : 'Thanks for reaching out!',
		autoResponseBody: "I got your message and I'll get back to you.",
		autoResponseClosing: ['Jeff Glaza', 'Classic Log Homes, Inc.'],
	},
};
