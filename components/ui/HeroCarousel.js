'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import SanityImage from '@/components/ui/SanityImage';
import { getSanityImageUrl } from '@/utils/cms/getSanityImageUrl';

const SLIDE_DURATION = 5200; // how long each image holds (ms)
const FADE_DURATION = 6.5; // crossfade length (s)

// Ask Sanity for the whole picture, not one already trimmed to a TV shape.
// The pictures fill a wide, short window, so some of each one is always cut
// off. Cutting it twice is what was losing the rooftops.
const HERO_SIZE = { width: 2000, height: null, quality: 85, fit: 'max' };
const BLUR_SIZE = { width: 240, height: null, quality: 40, fit: 'max' };

// Pictures that are never cut at the top or the bottom. The window is wide
// and short, so a house that fills its photo from roof to ground loses the
// roof or the ground when the photo is stretched to the window's width.
// These are shown at the window's full height instead, with a soft blurred
// copy of the same photo filling the sides. On a phone the window is not
// wide, so they simply fill it as the others do.
//
// Each entry is the first part of the picture's file id in Sanity (it is in
// the picture's web address). To add or drop one, tell Claude which picture.
const SHOW_WHOLE = [
	'cbb95420', // Copper Creek cabin (Cummingham1.jpg)
	'ed764c1a', // The Grand Oak model (Hoffman Log Home 18.jpg)
];

const isShownWhole = (image) => {
	const url = image?.asset?.url || '';
	return SHOW_WHOLE.some((id) => url.includes(`/${id}`));
};

// Sanity puts the picture's size in its file name: ...-4052x2701.jpg
const sizeFromUrl = (url = '') => {
	const m = url.match(/-(\d+)x(\d+)\.[a-z0-9]+$/i);
	return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
};

// Which part of the picture stays in view is set per picture, by the round
// focus circle in Studio. Put the circle up on the roof and the roof stays;
// with no circle the middle of the picture shows.
const heroFocus = (image) => {
	const x = image?.hotspot?.x ?? 0.5;
	const y = image?.hotspot?.y ?? 0.5;
	return { objectPosition: `${x * 100}% ${y * 100}%` };
};

const SIDE_FADE =
	'linear-gradient(to right, transparent 0, #000 3%, #000 97%, transparent 100%)';

const WholePicture = ({ image, alt, priority }) => {
	const size = sizeFromUrl(image.asset.url);
	const sharp = getSanityImageUrl(image, HERO_SIZE);
	const soft = getSanityImageUrl(image, BLUR_SIZE);
	if (!size || !sharp || !soft) return null;

	return (
		<>
			<Image
				src={soft}
				alt=''
				aria-hidden
				fill
				unoptimized
				sizes='100vw'
				style={{
					objectFit: 'cover',
					filter: 'blur(22px) brightness(0.55)',
					transform: 'scale(1.15)',
				}}
			/>
			<Image
				src={sharp}
				alt={alt}
				width={size.width}
				height={size.height}
				unoptimized
				priority={priority}
				style={{
					position: 'absolute',
					top: 0,
					left: '50%',
					height: '100%',
					width: 'auto',
					maxWidth: 'none',
					transform: 'translateX(-50%)',
					WebkitMaskImage: SIDE_FADE,
					maskImage: SIDE_FADE,
				}}
			/>
		</>
	);
};

const HeroCarousel = ({ images, alt = '', className = '' }) => {
	const slides = images?.length ? images : [];
	const [active, setActive] = useState(0);
	const reduceMotion = useReducedMotion();

	// Auto-advance — only when there's more than one image
	useEffect(() => {
		if (slides.length <= 1 || reduceMotion) return;

		const id = setInterval(() => {
			setActive((prev) => (prev + 1) % slides.length);
		}, SLIDE_DURATION);

		return () => clearInterval(id);
	}, [slides.length, reduceMotion]);

	if (!slides.length) return null;

	return (
		<div className={`absolute inset-0 overflow-hidden ${className}`}>
			{slides.map((image, i) => (
				<motion.div
					key={i}
					className='absolute inset-0 overflow-hidden'
					style={{ zIndex: i === active ? 1 : 0 }}
					initial={false}
					animate={{ opacity: i === active ? 1 : 0 }}
					transition={{
						duration: reduceMotion ? 0 : FADE_DURATION,
						ease: [0.4, 0, 0.2, 1],
					}}
				>
					{isShownWhole(image) && sizeFromUrl(image.asset?.url) ? (
						<WholePicture image={image} alt={alt} priority={i === 0} />
					) : (
						<SanityImage
							image={image}
							alt={alt}
							customSize={HERO_SIZE}
							fill
							priority={i === 0}
							sizes='100vw'
							style={heroFocus(image)}
						/>
					)}
				</motion.div>
			))}
		</div>
	);
};

export default HeroCarousel;
