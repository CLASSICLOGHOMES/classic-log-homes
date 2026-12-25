import { notFound } from 'next/navigation';
import Link from 'next/link';

import { fetchContent as fc } from '@/utils/cms/fetchContent';
import { buildPageMetadata as BPM } from '@/utils/seo/buildPageMetadata';
import { floorPlanSeo } from '@/utils/seo/floorPlanSeo';
// import { FETCH_FLOOR_PLAN_QUERY as Q } from '@/data/queries/pages/FETCH_FLOOR_PLAN_QUERY'
import { FETCH_FLOOR_PLAN_QUERY as Q } from '@/data/queries/floor-plans/FETCH_FLOOR_PLAN_QUERY';
import { FETCH_FLOOR_PLAN_SLUGS_QUERY as SLUGS_Q } from '@/data/queries/floor-plans/FETCH_FLOOR_PLANS_SLUGS_QUERY';
import { getAlbums } from '@/utils/photos/getAlbums';

import PageContainer from '@/components/animations/PageContainer';
import TopHeading from '@/components/sections/cabin-plans/TopHeading';
import NavigationContainer from '@/components/layout/navigation/NavigationContainer';
import Specs from '@/components/sections/cabin-plans/Specs';
import MainGallery from '@/components/sections/cabin-plans/MainGallery';
import AboutThePlan from '@/components/sections/cabin-plans/AboutThePlan';
import FeaturesAndPrintsContainer from '@/components/sections/cabin-plans/FeaturesAndPrintsContainer';
import Details from '@/components/sections/cabin-plans/Details';
import ContactSection from '@/components/sections/shared/ContactSection';
import LikeButton from '@/components/sections/photos/LikeButton';
import ShareButton from '@/components/sections/photos/ShareButton';
import Reveal from '@/components/animations/Reveal';

export async function generateStaticParams() {
	const slugs = await fc(SLUGS_Q);

	return (slugs || []).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
	const { slug } = await params;

	return await BPM({
		slug: `/floor-plans/${slug}`,
		query: Q,
		params: { slug },
		fallback: floorPlanSeo,
	});
}

const FloorPlan = async ({ params }) => {
	const { slug } = await params;
	const raw = await fc(Q, { slug });

	if (!raw) notFound();

	const data = { ...raw, startingPrice: raw.startingPrice?.trim() || null };

	// Job pages that name this plan (the floorPlan line on a job in
	// data/photos/sampleAlbums.js). Each gets a link under the pictures.
	const builtJobs = (await getAlbums()).filter(
		(album) => album.floorPlan?.slug === slug,
	);

	return (
		<>
			<NavigationContainer />
			<PageContainer>
				{/* Above the fold — PageContainer's fade already covers this block.
	    MainGallery holds the LCP image; don't put a reveal on it. */}
				<div className='max-container pt-6 lg:pt-10 3xl:pt-12'>
					<div className='mb-0.75 flex items-center justify-between gap-1 lg:mb-1'>
						<p className='text-overline text-gold'>Floor Plan</p>
						<div className='flex gap-0.75'>
							<ShareButton
								round
								path={`/floor-plans/${slug}`}
								title={`${data.name} | Classic Log Homes`}
								label='Share this plan'
								event={`Floor Plan - ${data.name}`}
							/>
							<LikeButton path={`/floor-plans/${slug}`} thing='this plan' />
						</div>
					</div>
					<TopHeading
						name={data.name}
						startingPrice={data.startingPrice}
						heroIntro={data.heroIntro}
					/>
					<Specs data={data.specs} />
					<MainGallery
						heroImage={data.heroImage}
						additionalImages={data.renderings}
					/>
					{builtJobs.length > 0 && (
						<div className='space-y-0.5 pt-1.5 lg:pt-2'>
							{builtJobs.map((job) => (
								<p key={job.slug} className='text-paragraph-lg'>
									<Link
										href={`/photos/${job.slug}`}
										className='font-[600] text-gold underline'
										data-event={`Floor Plan - Built Job - ${job.title}`}
									>
										See this plan built: {job.title} &rarr;
									</Link>
								</p>
							))}
						</div>
					)}
				</div>

				<div className='max-container space-y-5 lg:space-y-10 mt-5 lg:mt-10'>
					<Reveal amount={0.1}>
						<AboutThePlan
							data={data.about}
							walkAroundURL={data.walkaroundUrl}
						/>
					</Reveal>

					<Reveal amount={0.1}>
						<FeaturesAndPrintsContainer
							keyFeatures={data.keyFeatures}
							bluePrintImages={data.blueprintImages}
						/>
					</Reveal>

					<Reveal amount={0.1}>
						<Details
							name={data.name}
							overline='Details'
							startingPrice={data.startingPrice}
							packageIncluded={data.packageIncluded}
							packageNotIncluded={data.packageNotIncluded}
							packageFootnote={data.packageFootnote}
						/>
					</Reveal>

					<Reveal amount={0.1}>
						<ContactSection data={data.contact} currentPlanName={data.name} />
					</Reveal>
				</div>
			</PageContainer>
		</>
	);
};

export default FloorPlan;

export const revalidate = 10;
