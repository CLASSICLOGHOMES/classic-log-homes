// app/sitemap.js
//
// The page list given to Google at /sitemap.xml.
// It is built from what is published in Sanity, so a floor plan added in the
// Studio shows up here on its own — no code change needed.

import { fetchContent } from '@/utils/cms/fetchContent';
import { fetchSeoSettings } from '@/utils/cms/fetchSeoSettings';
import { buildSitemapEntries } from '@/utils/seo/buildSitemapEntries';
import { getAlbums } from '@/utils/photos/getAlbums';

const SITEMAP_QUERY = `{
  "home": *[_type == "homePage" && _id == "homePage"][0]{ _updatedAt },
  "plans": *[_type == "floorPlan" && defined(slug.current) && seo.noIndex != true]
    | order(name asc) {
      "slug": slug.current,
      _updatedAt
    }
}`;

export default async function sitemap() {
	let siteUrl;
	let content = {};

	try {
		const [seo, data] = await Promise.all([
			fetchSeoSettings(),
			fetchContent(SITEMAP_QUERY),
		]);
		siteUrl = seo?.siteUrl;
		content = data || {};
	} catch (error) {
		// If Sanity can't be reached, still hand Google the pages that never change.
		console.error('Sitemap: could not load pages from Sanity', error);
	}

	return buildSitemapEntries({
		siteUrl,
		home: content.home,
		plans: content.plans,
		albums: await getAlbums(),
	});
}
