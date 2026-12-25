import Image from 'next/image';

import { getAlbums, getPhotosPage } from '@/utils/photos/getAlbums';

import PageContainer from '@/components/animations/PageContainer';
import NavigationContainer from '@/components/layout/navigation/NavigationContainer';
import AlbumCard from '@/components/sections/photos/AlbumCard';
import ShareButton from '@/components/sections/photos/ShareButton';
import ButtonLink from '@/components/ui/ButtonLink';

export async function generateMetadata() {
	const page = await getPhotosPage();
	const title = page.seo?.title || page.heading;
	const description = page.seo?.description || page.intro;

	return {
		title,
		description,
		alternates: { canonical: '/photos' },
		openGraph: {
			title,
			description,
			images: [
				{
					url: page.featureImage.src,
					width: page.featureImage.width,
					height: page.featureImage.height,
				},
			],
		},
	};
}

const PhotosPage = async () => {
	const [page, albums] = await Promise.all([getPhotosPage(), getAlbums()]);
	const feature = page.featureImage;

	return (
		<>
			<NavigationContainer />
			<PageContainer>
				<div className='max-container space-y-2.5 pt-6 lg:space-y-5 lg:pt-10 3xl:pt-12'>
					{/* Feature photo across the top */}
					<div className='relative aspect-[4/3] w-full overflow-hidden rounded sm:aspect-[16/9] lg:aspect-[21/9]'>
						<Image
							src={feature.src}
							alt={feature.alt || page.heading}
							fill
							priority
							unoptimized
							sizes='100vw'
							className='object-cover object-center'
						/>
						<div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent' />
						<div className='absolute right-0.75 top-0.75 lg:right-1.5 lg:top-1.5'>
							<ShareButton
								round
								label='Share our job photos'
								path='/photos'
								title={`${page.heading} | Classic Log Homes`}
								event='Photos Page'
							/>
						</div>
						<div className='absolute inset-x-0 bottom-0 space-y-0.5 p-1.25 lg:space-y-1 lg:p-3'>
							<p className='text-overline text-gold'>Photos</p>
							<h1>{page.heading}</h1>
							{page.intro && (
								<p className='max-w-[46rem] text-paragraph-lg'>{page.intro}</p>
							)}
						</div>
					</div>

					{/* The jobs */}
					<div className='grid gap-x-1 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-1.5 lg:gap-y-4'>
						{albums.map((album, i) => (
							<AlbumCard key={album.slug} album={album} priority={i < 3} />
						))}
					</div>

					<div className='flex flex-col items-start gap-1 border-t border-white/15 pt-2 lg:flex-row lg:items-center lg:justify-between lg:pt-3'>
						<p className='text-paragraph-lg'>
							Are you ready to build your story? Let&apos;s get started with some ideas.
						</p>
						<ButtonLink
							href='/#contact'
							variant='primary-on-dark'
							event='Photos - Contact'
						>
							Ask about your project
						</ButtonLink>
					</div>
				</div>
			</PageContainer>
		</>
	);
};

export default PhotosPage;
