// utils/seo/buildPageMetadata.js

import { fetchContent }     from '@/utils/cms/fetchContent'
import { fetchSeoSettings } from '@/utils/cms/fetchSeoSettings'

// `fallback` is optional: a function that builds { title, description, ogImage }
// from the page's own content. It is only used for boxes left blank in the
// page's SEO section in Sanity — what is typed there always wins.
export async function buildPageMetadata({ slug, query, params = {}, fallback }) {
	const [pageData, site] = await Promise.all([
		fetchContent(query, params),
		fetchSeoSettings(),
	])

	// seoSettings document not created in Sanity yet — return empty until it exists
	if (!site) return {}

	const seo = pageData?.seo
	const own = (pageData && fallback?.(pageData)) || {}

	// A page title gets " | Classic Log Homes" added by the site-wide template.
	// The site-wide default title already ends with the name, so it is used as-is.
	const pageTitle   = seo?.title || own.title
	const title       = pageTitle ?? { absolute: site.defaultTitle }
	const shareTitle  = pageTitle ?? site.defaultTitle
	const description = seo?.description || own.description || site.defaultDescription
	const ogImage     = seo?.ogImage || own.ogImage || site.ogImage

	return {
		title,
		description,
		keywords:    seo?.keywords    ?? site.keywords,
		alternates: {
			canonical: slug,
		},
		robots: {
			index:  seo?.noIndex ? false : true,
			follow: true,
		},
		openGraph: {
			title: shareTitle,
			description,
			images: [{
				url:    ogImage,
				width:  1200,
				height: 630,
			}],
		},
	}
}
