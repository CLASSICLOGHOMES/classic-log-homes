/** @type {import('next').NextConfig} */

// ---------------------------------------------------------------------------
// Addresses from the old website (before August 2026) that people and Google
// still visit. Each one is forwarded to the closest page on this site instead
// of showing "Page Not Found".
//
// moved()  = the page has a real match here. Tells Google the move is for good.
// forNow() = no match yet. Sends visitors somewhere useful until that page is
//            rebuilt; when it is, delete its line here.
// ---------------------------------------------------------------------------
const moved = (source, destination) => ({ source, destination, permanent: true });
const forNow = (source, destination) => ({ source, destination, permanent: false });

const oldSiteRedirects = [
	// Home, contact, privacy, reviews
	moved('/index.html', '/'),
	moved('/contact-us', '/#contact'),
	moved('/contact', '/#contact'),
	moved('/contact.html', '/#contact'),
	moved('/privacy.html', '/legal/privacy-policy'),
	moved('/privacy-policy', '/legal/privacy-policy'),
	moved('/testimonials.html', '/#reviews'),

	// Old plans that are on this site
	moved('/plans/sportsman-24x30', '/floor-plans/sportsman-log-cabin'),
	moved('/plans/the-north-carolina', '/floor-plans/north-carolina'),

	// Every other old plan, plan PDF and SoftPlan viewer file -> the plans list
	forNow('/plans/:path*', '/floor-plans'),
	forNow('/instructions-for-viewing-softplan-files', '/#floor-plans'),

	// Pricing: top of the home page until there is a Prices page to send them to.
	// The old calculator address is NOT forwarded any more: the calculator page
	// itself now lives there (app/log-home-package-calculator).
	forNow('/pricelist.pdf', '/'),

	// How it works
	forNow('/10-steps-to-your-dream-log-home', '/#how-it-works'),
	forNow('/steps.html', '/#how-it-works'),

	// Old information and product pages with no page here yet
	forNow('/log-home-faq', '/'),
	forNow('/faq.html', '/'),
	forNow('/log-corner-profiles', '/'),
	forNow('/hand-peeled-custom-milled-log-homes', '/'),
	forNow('/milled.html', '/'),
	forNow('/handcrafted.html', '/'),
	forNow('/8indlogpackages.htm', '/'),
	forNow('/furniture', '/'),
	forNow('/business-opportunities', '/'),
	forNow('/2x8Installation2020.pdf', '/'),
	forNow('/Cabin.pdf', '/'),
];

const nextConfig = {
	reactStrictMode: true,
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'cdn.sanity.io',
				pathname: '/**',
			},
		],
	},
	async redirects() {
		return oldSiteRedirects;
	},
};

export default nextConfig;
