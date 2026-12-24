// utils/seo/buildSitemapEntries.js
//
// Turns the published pages into the list Google reads at /sitemap.xml.

const FALLBACK_SITE_URL = 'https://www.classicloghomes.biz';

export function buildSitemapEntries({ siteUrl, home, plans, albums }) {
	const base = (siteUrl || FALLBACK_SITE_URL).replace(/\/+$/, '');
	const planList = (plans || []).filter((plan) => plan?.slug);

	// The home page lists the plans, so it counts as changed when any plan changes.
	const newest = [home?._updatedAt, ...planList.map((plan) => plan._updatedAt)]
		.filter(Boolean)
		.sort()
		.pop();

	return [
		{
			url: base,
			...(newest && { lastModified: newest }),
			priority: 1,
		},
		{
			url: `${base}/floor-plans`,
			...(newest && { lastModified: newest }),
			priority: 0.9,
		},
		...planList.map((plan) => ({
			url: `${base}/floor-plans/${plan.slug}`,
			...(plan._updatedAt && { lastModified: plan._updatedAt }),
			priority: 0.8,
		})),
		...(albums?.length
			? [
					{ url: `${base}/photos`, priority: 0.8 },
					...albums
						.filter((album) => album?.slug)
						.map((album) => ({
							url: `${base}/photos/${album.slug}`,
							priority: 0.6,
						})),
				]
			: []),
		{ url: `${base}/log-home-package-calculator`, priority: 0.8 },
		{ url: `${base}/legal/privacy-policy`, priority: 0.2 },
		{ url: `${base}/legal/accessibility`, priority: 0.2 },
	];
}
