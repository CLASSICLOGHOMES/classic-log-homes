import Link from 'next/link';

import { fetchContent as fc } from '@/utils/cms/fetchContent';
import { FETCH_ALL_FLOOR_PLANS_QUERY as Q } from '@/data/queries/floor-plans/FETCH_ALL_FLOOR_PLANS_QUERY';

import PageContainer from '@/components/animations/PageContainer';
import NavigationContainer from '@/components/layout/navigation/NavigationContainer';
import FloorPlanCard from '@/components/sections/shared/FloorPlanCard';
import ShareButton from '@/components/sections/photos/ShareButton';
import ButtonLink from '@/components/ui/ButtonLink';

// The all-plans page. It lists every floor plan that is published in the
// Studio, so a new plan shows here as soon as Publish is pressed.
//
// Order: the plans in the home page's "Plans to Feature" list come first, in
// the order they are arranged there in the Studio. The rest follow by name.
// Rearranging the featured list in the Studio rearranges this page too.
const FEATURED_ORDER_QUERY = `*[_type == "homePage" && _id == "homePage"][0].featuredPlans.plans[]._ref`;

const TITLE = 'Log Home and Log Cabin Floor Plans';
const DESCRIPTION =
	'All of our log home and log cabin floor plans in one place. Pick a plan to see the drawings, the sizes and what comes in the log package. Every plan can be changed to fit how you live.';

export const metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: '/floor-plans' },
	// The share picture is named here because setting openGraph on a page
	// drops the site-wide one.
	openGraph: { title: TITLE, description: DESCRIPTION, images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630 }] },
};

const FloorPlansPage = async () => {
	const [raw, featured] = await Promise.all([
		fc(Q).then((r) => r || []),
		fc(FEATURED_ORDER_QUERY).catch(() => null),
	]);
	const featuredIds = Array.isArray(featured) ? featured : [];
	const place = (plan) => {
		const i = featuredIds.indexOf(plan._id);
		return i === -1 ? featuredIds.length : i;
	};
	const plans = raw
		.map((plan, i) => ({
			...plan,
			startingPrice: plan.startingPrice?.trim() || null,
			_i: i,
		}))
		.sort((a, b) => place(a) - place(b) || a._i - b._i);

	return (
		<>
			<NavigationContainer />
			<PageContainer>
				<div className='max-container space-y-2.5 pt-6 lg:space-y-5 lg:pt-10 3xl:pt-12'>
					<div className='space-y-0.75 lg:space-y-1'>
						<div className='flex items-center justify-between gap-1'>
							<p className='text-overline text-gold'>Floor Plans</p>
							<ShareButton
								round
								label='Share our floor plans'
								path='/floor-plans'
								title='Log Home Floor Plans | Classic Log Homes'
								event='All Plans'
							/>
						</div>
						<h1>All floor plans</h1>
						<p className='max-w-[46rem] text-paragraph-lg'>
							Start with one of our plans, then talk through the changes you
							want. Every plan can be changed to fit how you live.
						</p>
					</div>

					<div className='grid gap-x-1 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-1.5 lg:gap-y-4'>
						{plans.map((plan) => (
							<Link
								key={plan._id}
								href={`/floor-plans/${plan.slug}`}
								className='block'
								data-event={`All Plans Card - ${plan.name} CTA`}
							>
								<FloorPlanCard data={plan} />
							</Link>
						))}
					</div>

					<div className='flex flex-col items-start gap-1 border-t border-white/15 pt-2 lg:flex-row lg:items-center lg:justify-between lg:pt-3'>
						<p className='text-paragraph-lg'>
							Have your own plan or a sketch? Tell Jeff what you have in mind.
						</p>
						<ButtonLink
							href='/#contact'
							variant='primary-on-dark'
							event='All Plans - Contact'
						>
							Ask about your plan
						</ButtonLink>
					</div>
				</div>
			</PageContainer>
		</>
	);
};

export default FloorPlansPage;
