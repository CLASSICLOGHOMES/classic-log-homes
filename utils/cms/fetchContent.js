import { sanityClient } from './sanityConnection';

// ─────────────────────────────────────────────────────────────────────────
// MOCK-UP ONLY. Do not merge. This branch shows proposed home page wording on
// a test copy so Jeff can read it in place. Once he OKs it, the wording goes
// into Sanity Studio and this branch gets closed.
// ─────────────────────────────────────────────────────────────────────────
const BUILT_HEADING = 'Wisconsin logs. A builder’s help. One direct line.';
const BUILT_BODY = [
    'Your logs are milled, peeled, and prepared right here in Wisconsin. I’m Jeff Glaza, and I’ve been building for 44+ years: foundations, framing and siding, then additions and remodeling.',
    'In 2004 I started my first hand-scribed log building, and that’s what started this business. People loved the look, but all that hand work and heavy equipment put it out of reach for a lot of them. So I developed log profiles that keep the knots and character that make a log home beautiful. No two logs look the same, and they come in a package you can put together yourself. If you’re interested in hand-scribed, we can do that too.',
    'We’ll go over your plan together and figure out what you need, and I’ll deliver the logs on my own truck. After all that prep work, we finally get to shake hands. If you’ve got things ready, I’ll stay a while and show you how to do your notching and how it all goes together. Maybe we can even build a corner together to get you started. After that I’m a text or a call away, and when you’re moved in, I’d love to come back and celebrate with you.',
    'People tell me they love log homes, but they’ve heard about the maintenance. Most of that comes from water getting on the logs, so I recommend overhangs of at least 4 feet, porches, and rain gutters to keep them dry. I enjoy teaching what I’ve learned along the way, and our goal is that your home is still standing 200 years from now.',
];

// The first hand-scribed building (2004), already in the home page slideshow.
// The hotspot keeps the log walls in view when the picture is cropped wide.
const FIRST_BUILD_PHOTO = 'bf424a477cf30e95fddac658602aff0b16eb5d19';
const FIRST_BUILD_HOTSPOT = { x: 0.5, y: 0.45, width: 1, height: 0.5 };

const PILLARS = [
    { value: '23+', label: 'Years in Business' },
    { value: 'WI-Made', label: 'Hand-Peeled Logs' },
    { value: 'USA', label: 'Nationwide Delivery' },
    { value: 'Hands-On', label: 'Help Getting Started' },
];

const PROVIDE_ITEMS = [
    'Full log walls, half-log siding, or 2x8 tongue and groove log siding (quarter log)',
    'Full log gables with detailed instructions, or log siding options',
    'Roof logs and timbers: ridge beams, purlins, and rafters',
    'Heavy log or timber beams and floor joists',
    'Log screws, PVC tape, and screw jacks',
    'Stock plans, as drawn, included with your log package',
    'Custom plans and changes, with a 3D model, quoted separately',
    'Cut list and detailed notes when you place your order',
    'On-site help getting started, then phone and text support through your build and beyond',
];

const SOURCE_ITEMS = [
    'Foundation, windows, doors, and roofing',
    'Plumbing, electrical, and HVAC',
    'Permits, septic, and well',
    'Interior finishing and cabinets',
    'Landscaping, lakes, forests, and wildlife',
];

const SUPPORT_ITEMS = [
    {
        title: 'Less maintenance by design',
        description:
            'Covered porches and large overhangs, sized to the height of the wall, protect your logs and log tails.',
    },
    {
        title: 'Log installation and notching',
        description:
            'Get the first couple of courses and your notches right, and you’re off and running.',
    },
    {
        title: 'Structural guidance: foundation to roofline',
        description:
            'Big overhangs need the right support, and I’ll show you how it’s built.',
    },
    {
        title: 'Trade coordination',
        description:
            'Foundation, well, septic, electrical, heating, and plumbing without conflicts.',
    },
    {
        title: 'Tips that keep the water out',
        description:
            'Proper flashing on dormers, gutters on the eaves, and stone down low where the rain splashes.',
    },
];

// Keyed by the step title in Studio today.
const STEPS = {
    'Design & Quote': {
        description:
            'We’ll work up a ballpark quote from your plan or your napkin sketch, or you can figure your own with our calculator. When you’re ready, we’ll finish up the plan and give you a firm price on the log package. What you see is what ships.',
    },
    'Source & Deliver': {
        title: 'Prepare & Deliver',
        description:
            'Once your plan is final and your order is in, your logs are sawed, peeled, dried, and delivered on our own truck.',
    },
    'Build Locally': {
        description:
            'You, your crew, or your builder put it together from the plans, cut list, and detailed notes. We’ll help you get started, and you can text or call with questions all the way through.',
    },
};

const mockUp = (data) => {
    if (!data || typeof data !== 'object') return data;
    let out = data;

    // Home page
    if (data.process?.builtBody) {
        const firstBuild = (data.hero?.images || []).find((img) =>
            img?.asset?.url?.includes(FIRST_BUILD_PHOTO),
        );
        out = {
            ...data,
            hero: {
                ...data.hero,
                headline: 'Wisconsin-Made Log Home Packages. Made the Classic Way.',
                subheadline:
                    'True hand-peeled log packages for builders and DIYers. Quality materials, fair pricing, and direct support anytime you need it, from the first napkin sketch to long after you move in.',
            },
            pillars: { ...data.pillars, items: PILLARS },
            whatYoureBuying: {
                ...data.whatYoureBuying,
                body: 'We deliver the log package right to your build site and help you get started. From there, you or your contractor take over, and we’re a text or a call away.',
                provideItems: PROVIDE_ITEMS,
                sourceItems: SOURCE_ITEMS,
            },
            featuredPlans: {
                ...data.featuredPlans,
                subheadline:
                    'Pick a plan you like and build it just the way it’s drawn, or we’ll go over changes to fit your land, your budget, and the way you want to build.',
            },
            process: {
                ...data.process,
                steps: (data.process.steps || []).map((step) => ({
                    ...step,
                    description: step.description?.replace(
                        'full logs or half logs',
                        'full logs or half-log siding',
                    ),
                    ...(STEPS[step.title?.trim()] || {}),
                })),
                millImage: firstBuild
                    ? { ...firstBuild, hotspot: FIRST_BUILD_HOTSPOT }
                    : data.process.millImage,
                builtHeading: BUILT_HEADING,
                builtBody: BUILT_BODY,
            },
            support: {
                ...data.support,
                overline: 'Support',
                // \u2060 keeps "move-in" together when the heading wraps.
                heading: 'Support from the first sketch to move-\u2060in day and beyond',
                items: SUPPORT_ITEMS,
                intro: 'When you run into a question, text or call me, and I’ll help you think it through.',
                footnote:
                    'From foundations to roofs and everything in between, I’ve learned from the best, the worst, and my own trial and error. I’m a fussy carpenter, and I like things done right.',
            },
        };
    }

    // Contact box (the floor plan pages show the same one)
    if (data.contact?.body) {
        out = {
            ...out,
            contact: {
                ...data.contact,
                body: 'Text me your name and a little about what you’d like to build, and I’ll set up a time to talk. Texting is the fastest way to reach me, but you can call too. Either way, you’re talking straight to me.',
            },
        };
    }

    // Footer line
    if (data.footer?.tagline) {
        out = {
            ...out,
            footer: {
                ...data.footer,
                tagline:
                    'Wisconsin-made log home packages for do-it-yourselfers and builders. Got a sketch on a napkin, or a photo? Text it over, and we’ll go from there. Delivering hand-peeled logs nationwide since 2004.',
            },
        };
    }

    return out;
};

export async function fetchContent(query, params = {}) {
    try {
        const data = await sanityClient.fetch(query, params, {
            perspective: 'published',
            next: { revalidate: 10 },
        });

        return mockUp(data);
    } catch (error) {
        console.error('Error fetching data:', error);
        throw new Error('Failed to fetch data');
    }
}
