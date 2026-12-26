// utils/plans/planKind.js
//
// The words people type when they look for a plan, built from the plan's own
// details: "28x38 Log Home with Loft". Used in the gold line over the name on
// the plan cards and the plan page, and in the title Google shows.

// A plan counts as having a loft when its own wording says so. List a plan
// here when it has a loft but its page never mentions it.
const LOFT_PLANS = ['north-carolina'];

// Goes in every plan query, so the cards know about the loft without having
// to load the whole write-up.
export const HAS_LOFT_FIELD = `"mentionsLoft": coalesce(shortDescription match "loft*", false)
    || coalesce(heroIntro match "loft*", false)
    || coalesce(about match "loft*", false)
    || coalesce(keyFeatures match "loft*", false)`;

// "28' x 38'" becomes "28x38", the way people type it. Anything that is not
// two plain numbers is left as it was typed in the Studio.
export function plainSize(dimensions) {
	const typed = (dimensions || '').trim();
	const m = typed.match(/^(\d+)\s*['’′]?\s*[x×]\s*(\d+)\s*['’′]?$/i);
	return m ? `${m[1]}x${m[2]}` : typed;
}

export function planKind(plan, { floorPlan = false } = {}) {
	const category = (plan?.category || '').trim();
	const isCabin = /cabin/i.test(`${category} ${plan?.name || ''}`);
	// Something like "Garage" picked in the Studio reads "Log Garage".
	const other = category && !/home|house/i.test(category) ? `Log ${category}` : 'Log Home';
	const hasLoft = plan?.mentionsLoft || LOFT_PLANS.includes(plan?.slug);

	return [
		plainSize(plan?.specs?.dimensions),
		isCabin ? 'Log Cabin' : other,
		floorPlan && 'Floor Plan',
		hasLoft && 'with Loft',
	]
		.filter(Boolean)
		.join(' ');
}
