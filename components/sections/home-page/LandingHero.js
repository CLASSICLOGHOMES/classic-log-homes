import ButtonLink from '@/components/ui/ButtonLink';
import HeroCarousel from '@/components/ui/HeroCarousel';
import HeroButtons from './HeroButtons';

// Home page, computer screens. The header band has its own space above, so
// the pictures start right under it and fill the rest of the first screen.
// Only a small headline and the two buttons sit on the pictures; the short
// paragraph is just below them.
const LandingHero = ({ data }) => {
	const { headline, subheadline, images, ctaPrimary, ctaSecondary } = data;

	const headlineLines = headline
		.split('.')
		.map((line) => line.trim())
		.filter(Boolean)
		.map((line) => `${line}.`);

	return (
		<section className='relative w-full'>
			<div className='relative h-[calc(100vh-var(--header-h,7rem))] min-h-[26rem] w-full overflow-hidden'>
				<HeroCarousel images={images} alt={headline} className='z-0' />

				<div className='pointer-events-none absolute inset-x-0 top-1.5 z-20'>
					<div className='max-container flex justify-end'>
						<div className='pointer-events-auto'>
							<HeroButtons />
						</div>
					</div>
				</div>

				{/* A light fade at the bottom so the headline can be read. */}
				<div
					aria-hidden
					className='absolute inset-x-0 bottom-0 z-10 h-[34%] bg-gradient-to-b from-transparent to-black/85'
				/>

				<div className='max-container absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 pb-1.5 xl:pb-2 text-white'>
					<h1 className='!text-[clamp(1.5rem,2.2vw,2.75rem)] !leading-[1.15]'>
						{headlineLines.map((line, i) => (
							<span key={i} className='block'>
								{line}
							</span>
						))}
					</h1>

					<div className='flex shrink-0 items-center gap-0.5 lg:gap-1'>
						<ButtonLink
							href={'/#floor-plans'}
							variant='primary-on-dark'
							event='Hero - Floor Plans CTA'
						>
							{ctaPrimary?.label || 'Learn More'}
						</ButtonLink>
						<ButtonLink
							href={'/#contact'}
							variant='secondary-on-dark'
							event='Hero - Contact CTA'
						>
							{ctaSecondary?.label || 'Contact Us'}
						</ButtonLink>
					</div>
				</div>
			</div>

			<div className='max-container pt-1.5 xl:pt-2 pb-2 xl:pb-3'>
				<p className='text-paragraph-lg max-w-[62rem]'>{subheadline}</p>
			</div>

			{/* The next section is pulled up by this much on the home page. */}
			<div aria-hidden className='h-[5vh] shrink-0' />
		</section>
	);
};

export default LandingHero;
