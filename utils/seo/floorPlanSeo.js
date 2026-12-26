// utils/seo/floorPlanSeo.js
//
// Builds the Google title, description and share picture for a floor plan
// from the plan's own details, so every plan shows up as itself in search.
// Only used when the SEO boxes for that plan are left blank in Sanity —
// anything typed there wins.

import { planKind } from '@/utils/plans/planKind';

const MAX_DESCRIPTION = 160;

function plural(count, word) {
	return `${count} ${word}${count === 1 ? '' : 's'}`;
}

function shorten(text, max) {
	if (text.length <= max) return text;
	const cut = text.slice(0, max - 3);
	const lastSpace = cut.lastIndexOf(' ');
	return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length).replace(/[\s,;:.(-]+$/, '')}...`;
}

export function floorPlanSeo(plan) {
	const name = (plan?.name || '').trim();
	if (!name) return {};

	const isCabin = /cabin/i.test(`${plan.category || ''} ${name}`);
	const kind = isCabin ? 'Log Cabin' : 'Log Home';
	// "Sportsman Log Cabin" becomes "Sportsman", since the rest of the title says it.
	const shortName = name.replace(/\s+log (cabin|home)$/i, '');

	const specs = plan.specs || {};
	const dimensions = (specs.dimensions || '').trim();

	// "The Hixton, 28x38 Log Home Floor Plan with Loft", same as the gold line.
	const title = `${shortName}, ${planKind(plan, { floorPlan: true })}`;

	const facts = [];
	if (specs.squareFeet > 0) {
		facts.push(`${Number(specs.squareFeet).toLocaleString('en-US')} sq ft`);
	}
	if (specs.bedrooms > 0) facts.push(plural(specs.bedrooms, 'bedroom'));
	if (specs.bathrooms > 0) facts.push(plural(specs.bathrooms, 'bath'));

	// "24' x 30' log cabin plan: 1,056 sq ft, 2 bedrooms, 2 baths."
	let factSentence = '';
	if (dimensions || facts.length) {
		const lead = [dimensions, `${kind.toLowerCase()} plan`]
			.filter(Boolean)
			.join(' ');
		const line = facts.length ? `${lead}: ${facts.join(', ')}.` : `${lead}.`;
		factSentence = line.charAt(0).toUpperCase() + line.slice(1);
	}

	const story = (plan.shortDescription || plan.heroIntro || '')
		.replace(/\s+/g, ' ')
		.trim();

	const combined = [factSentence, story].filter(Boolean).join(' ');
	const description = combined ? shorten(combined, MAX_DESCRIPTION) : undefined;

	const heroUrl = plan.heroImage?.asset?.url;
	const ogImage = heroUrl
		? `${heroUrl}?w=1200&h=630&fit=crop&auto=format`
		: undefined;

	return { title, description, ogImage };
}
