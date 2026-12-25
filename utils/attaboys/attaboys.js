// utils/attaboys/attaboys.js
//
// Keeps count of the likes (the heart) and the shares on each page.
// Server only. The counts live in Sanity as small "attaboy" records, one for
// each page. The dot in the record's name keeps it private: only the site
// itself can read it, not the public. Nothing about the visitor is saved.
import { createHash, timingSafeEqual } from 'crypto';

import { sanityClient } from '@/utils/cms/sanityConnection';
import { getAlbums } from '@/utils/photos/getAlbums';

// Test copies of the site keep their own count, so trying the heart on a test
// copy never adds to the real numbers.
const PREFIX = process.env.VERCEL_ENV === 'production' ? 'attaboy' : 'attaboytest';

// The owner's page is /attaboys/<his key>. Only the key's fingerprint is here,
// so the key can't be worked out from this code.
const KEY_FINGERPRINT = 'c931d92f56fb6b93aea7da81cd919a63bc49fd34c1f991761fc3714017ee2703';

export const isOwnerKey = (key) => {
	const given = createHash('sha256').update(String(key || '')).digest();
	return timingSafeEqual(given, Buffer.from(KEY_FINGERPRINT, 'hex'));
};

const OTHER_PAGES = {
	'/': 'Home page',
	'/floor-plans': 'All floor plans',
	'/photos': 'Job photos',
	'/log-home-package-calculator': 'Price calculator',
};

const recordId = (page) =>
	`${PREFIX}.${page === '/' ? 'home' : page.slice(1).replaceAll('/', '.')}`;

// Only pages that are really on the site can be counted.
export async function isCountedPage(page) {
	if (typeof page !== 'string' || page.length > 160) return false;
	if (Object.hasOwn(OTHER_PAGES, page)) return true;

	const [, section, slug] = page.match(/^\/(floor-plans|photos)\/([a-z0-9-]+)$/) || [];
	if (section === 'photos') {
		return (await getAlbums()).some((album) => album.slug === slug);
	}
	if (section === 'floor-plans') {
		const found = await sanityClient.fetch(
			'count(*[_type == "floorPlan" && slug.current == $slug])',
			{ slug },
		);
		return found > 0;
	}
	return false;
}

// `what` is 'like', 'unlike' or 'share'.
export async function countAttaboy(page, what) {
	const _id = recordId(page);
	const now = new Date().toISOString();

	if (what === 'unlike') {
		const likes = await sanityClient.fetch('*[_id == $_id][0].likes', { _id });
		if (!(likes > 0)) return;
		await sanityClient.patch(_id).dec({ likes: 1 }).commit();
		return;
	}

	await sanityClient
		.transaction()
		.createIfNotExists({ _id, _type: 'attaboy', page, likes: 0, shares: 0 })
		.patch(_id, (record) =>
			what === 'share'
				? record.inc({ shares: 1 }).set({ lastShare: now })
				: record.inc({ likes: 1 }).set({ lastLike: now }),
		)
		.commit();
}

// Everything the owner's page shows, most likes first.
export async function getAttaboys() {
	const [records, plans, albums] = await Promise.all([
		sanityClient.fetch(
			'*[_type == "attaboy" && _id in path($path)]{ page, likes, shares, lastLike, lastShare }',
			{ path: `${PREFIX}.**` },
			{ cache: 'no-store' },
		),
		sanityClient.fetch(
			'*[_type == "floorPlan" && defined(slug.current) && !(_id in path("drafts.**"))]{ name, "slug": slug.current }',
			{},
			{ cache: 'no-store' },
		),
		getAlbums(),
	]);

	const byPage = new Map(records.map((record) => [record.page, record]));
	const row = (page, name) => {
		const { likes = 0, shares = 0, lastLike, lastShare } = byPage.get(page) || {};
		const last = [lastLike, lastShare].filter(Boolean).sort().pop() || null;
		return { page, name, likes, shares, last };
	};
	const best = (a, b) =>
		b.likes - a.likes || b.shares - a.shares || a.name.localeCompare(b.name);

	const groups = {
		plans: plans.map((plan) => row(`/floor-plans/${plan.slug}`, plan.name)).sort(best),
		jobs: albums.map((album) => row(`/photos/${album.slug}`, album.title)).sort(best),
		others: Object.entries(OTHER_PAGES).map(([page, name]) => row(page, name)).sort(best),
	};
	const all = Object.values(groups).flat();

	return {
		...groups,
		likes: all.reduce((sum, item) => sum + item.likes, 0),
		shares: all.reduce((sum, item) => sum + item.shares, 0),
	};
}
