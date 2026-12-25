import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getAlbum, getAlbums } from '@/utils/photos/getAlbums';

import PageContainer from '@/components/animations/PageContainer';
import NavigationContainer from '@/components/layout/navigation/NavigationContainer';
import AlbumGallery from '@/components/sections/photos/AlbumGallery';
import LikeButton from '@/components/sections/photos/LikeButton';
import ShareButton from '@/components/sections/photos/ShareButton';
import ButtonLink from '@/components/ui/ButtonLink';

export async function generateStaticParams() {
	const albums = await getAlbums();
	return albums.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }) {
	const { slug } = await params;
	const album = await getAlbum(slug);
	if (!album) return {};

	// "Log siding on a lake home, Mercer, Wisconsin"
	const title =
		album.seo?.title || [album.title, album.location].filter(Boolean).join(', ');
	const description = album.seo?.description || album.summary;
	const cover = album.photos[0];

	return {
		title,
		description,
		alternates: { canonical: `/photos/${album.slug}` },
		openGraph: {
			title,
			description,
			images: [{ url: cover.src, width: cover.width, height: cover.height }],
		},
	};
}

const AlbumPage = async ({ params }) => {
	const { slug } = await params;
	const album = await getAlbum(slug);

	if (!album) notFound();

	const count = album.photos.length;
	// The job's first photo, shown under the title beside the story.
	const cover = album.photos[0];
	const albumPath = `/photos/${album.slug}`;

	return (
		<>
			<NavigationContainer />
			<PageContainer>
				<div className='max-container space-y-2 pt-6 lg:space-y-4 lg:pt-10 3xl:pt-12'>
					<div className='flex items-center justify-between gap-1'>
						<Link
							href='/photos'
							className='inline-block text-paragraph font-[600] text-gold hover:underline'
						>
							&larr; All job photos
						</Link>
						<div className='flex gap-0.75'>
							<ShareButton
								round
								path={albumPath}
								title={album.title}
								label='Share this job'
								event={`Album Top - ${album.title}`}
							/>
							<LikeButton path={albumPath} thing='this job' />
						</div>
					</div>

					<div className='grid gap-1.5 lg:grid-cols-2 lg:gap-6 xl:gap-8'>
						<div className='space-y-0.75 lg:sticky lg:top-[6rem] lg:space-y-1 lg:self-start'>
							<p className='text-overline text-gold'>
								{[album.location, album.product].filter(Boolean).join('  |  ')}
							</p>
							<h1 className='!text-[clamp(1.9rem,3.2vw,3.75rem)]'>{album.title}</h1>

							{cover && (
								<figure className='pt-0.75 lg:pt-1.5'>
									<Image
										src={cover.src}
										alt={cover.alt || cover.caption || ''}
										width={cover.width}
										height={cover.height}
										unoptimized
										priority
										className='h-auto max-h-[60vh] w-auto max-w-full rounded-sm'
									/>
									{cover.caption && (
										<figcaption className='mt-0.5 text-paragraph-sm text-white/80'>
											{cover.caption}
										</figcaption>
									)}
								</figure>
							)}
						</div>

						<div className='space-y-1 lg:space-y-1.25'>
							{(album.story?.length ? album.story : [album.summary])
								.filter(Boolean)
								.map((paragraph) => (
									<p key={paragraph} className='text-paragraph-lg'>
										{paragraph}
									</p>
								))}

							{album.credit?.url && (
								<p className='text-paragraph'>
									{album.credit.text}{' '}
									<a
										href={album.credit.url}
										target='_blank'
										rel='noopener noreferrer'
										className='font-[600] text-gold underline'
									>
										{album.credit.label || album.credit.url}
									</a>
								</p>
							)}

							{album.sheet?.url && (
								<p className='text-paragraph'>
									{album.sheet.text}{' '}
									<a
										href={album.sheet.url}
										target='_blank'
										rel='noopener noreferrer'
										className='font-[600] text-gold underline'
									>
										{album.sheet.label}
									</a>
								</p>
							)}

							{album.review?.quote && (
								<figure className='border-l-4 border-gold pl-1 lg:pl-1.25'>
									<blockquote className='text-paragraph-lg italic'>
										&ldquo;{album.review.quote}&rdquo;
									</blockquote>
									<figcaption className='pt-0.5 text-paragraph text-white/70'>
										{[album.review.name, album.location]
											.filter(Boolean)
											.join(', ')}
										{album.review.url && (
											<>
												{'  |  '}
												<a
													href={album.review.url}
													target='_blank'
													rel='noopener noreferrer'
													className='font-[600] text-gold underline'
												>
													Read the full review on Google
												</a>
											</>
										)}
									</figcaption>
								</figure>
							)}

							{album.floorPlan?.slug && (
								<p className='text-paragraph'>
									<Link
										href={`/floor-plans/${album.floorPlan.slug}`}
										className='font-[600] text-gold underline'
									>
										See the floor plan
										{album.floorPlan.title ? `: ${album.floorPlan.title}` : ''}{' '}
										&rarr;
									</Link>
								</p>
							)}

							<div className='flex flex-wrap items-center gap-1'>
								<ShareButton
									path={albumPath}
									title={album.title}
									label='Share this job'
									event={`Album - ${album.title}`}
								/>
								<p className='text-paragraph text-white/70'>
									{count} {count === 1 ? 'photo' : 'photos'}. Click any photo to
									see it full size.
								</p>
							</div>
						</div>
					</div>

					<AlbumGallery
						photos={album.photos}
						albumTitle={album.title}
						albumPath={albumPath}
					/>

					<div className='flex flex-col items-start gap-1.25 border-t border-white/15 pt-2 lg:flex-row lg:items-center lg:justify-between lg:pt-3'>
						<ButtonLink
							href='/#contact'
							variant='primary-on-dark'
							event={`Album - ${album.title} - Contact`}
						>
							Ask about a job like this
						</ButtonLink>

						{album.next && (
							<Link
								href={`/photos/${album.next.slug}`}
								className='text-paragraph-lg font-[600] text-gold hover:underline'
							>
								Next job: {album.next.title} &rarr;
							</Link>
						)}
					</div>
				</div>
			</PageContainer>
		</>
	);
};

export default AlbumPage;
