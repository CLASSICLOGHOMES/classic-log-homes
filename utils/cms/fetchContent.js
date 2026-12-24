import { sanityClient } from './sanityConnection';

// ─────────────────────────────────────────────────────────────────────────
// MOCK-UP ONLY. Do not merge. This branch shows proposed home page wording on
// a test copy so Jeff can read it in place. Once he OKs it, the wording goes
// into Sanity Studio and this branch gets closed.
// ─────────────────────────────────────────────────────────────────────────
const BUILT_HEADING = 'Wisconsin logs. A builder’s help. One direct line.';
const BUILT_BODY = [
    'Your logs are milled, peeled, and prepared right here in Wisconsin. With them, you get Jeff Glaza. He’s been building for 44+ years, starting with foundations, then framing, siding, and roofs, and about 30 of those years with logs and timbers.',
    'He goes over your plan, figures out what you need, and delivers the logs on his own truck, because he wants to meet you and be there when your dream shows up. If you’ve got things ready, he’ll stay and help you get started. After that he’s a text or a call away, and he’ll do his best to see you through.',
    'He wants your house standing 200 years from now, and he wants you to learn from what he knows while you build it.',
];

const TILES = {
    'manufacturing network': { value: 'WI-made', label: 'hand-peeled logs' },
    'Direct Package Support': { value: 'Hands-on', label: 'help getting started' },
};

const LINES = {
    'Phone + on-site support through your build':
        'On-site help getting started, then phone support through your build',
};

const swapLines = (value) => {
    if (typeof value === 'string') return LINES[value.trim()] || value;
    if (Array.isArray(value)) return value.map(swapLines);
    if (value && typeof value === 'object') {
        return Object.fromEntries(
            Object.entries(value).map(([k, v]) => [k, swapLines(v)]),
        );
    }
    return value;
};

const mockUp = (data) => {
    if (!data || typeof data !== 'object') return data;
    let out = data;

    // Home page
    if (data.process?.builtBody) {
        out = {
            ...data,
            pillars: {
                ...data.pillars,
                items: (data.pillars?.items || []).map((tile) => ({
                    ...tile,
                    ...(TILES[tile.label?.trim()] || {}),
                })),
            },
            whatYoureBuying: swapLines(data.whatYoureBuying),
            process: {
                ...data.process,
                steps: (data.process.steps || []).map((step) =>
                    step.title?.trim() === 'Source & Deliver'
                        ? {
                              ...step,
                              title: 'Prepare & Deliver',
                              description:
                                  'Once your plan is final and your order is in, your logs are peeled, prepared, and delivered right to your build site on our own truck.',
                          }
                        : step,
                ),
                builtHeading: BUILT_HEADING,
                builtBody: BUILT_BODY,
            },
            support: {
                ...data.support,
                footnote:
                    '44+ years across every phase of construction. Jeff knows what fails, what lasts, and how to tell the difference.',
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
                    'Wisconsin-made log home packages with a builder’s help from start to finish. Delivering hand-peeled logs nationwide since 2004.',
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
