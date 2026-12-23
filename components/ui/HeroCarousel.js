'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SanityImage from '@/components/ui/SanityImage';

const SLIDE_DURATION = 5200; // how long each image holds (ms)
const FADE_DURATION = 6.5; // crossfade length (s)

// Ask Sanity for the whole picture, not one already trimmed to a TV shape.
// The pictures fill a wide, short window, so some of each one is always cut
// off. Cutting it twice is what was losing the rooftops.
const HERO_SIZE = { width: 2000, height: null, quality: 85, fit: 'max' };

// Keep the top of the picture (the roof) and let the ground go instead. A
// focus circle set in Studio still steers it left and right, and up and down
// within the upper part of the picture.
const heroFocus = (image) => {
	const x = image?.hotspot?.x ?? 0.5;
	const y = image?.hotspot ? Math.min(image.hotspot.y * 0.6, 0.35) : 0.15;
	return { objectPosition: `${x * 100}% ${y * 100}%` };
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
		<div className={`absolute inset-0 ${className}`}>
			{slides.map((image, i) => (
				<motion.div
					key={i}
					className='absolute inset-0'
					style={{ zIndex: i === active ? 1 : 0 }}
					initial={false}
					animate={{ opacity: i === active ? 1 : 0 }}
					transition={{
						duration: reduceMotion ? 0 : FADE_DURATION,
						ease: [0.4, 0, 0.2, 1],
					}}
				>
					<SanityImage
						image={image}
						alt={alt}
						customSize={HERO_SIZE}
						fill
						priority={i === 0}
						sizes='100vw'
						style={heroFocus(image)}
					/>
				</motion.div>
			))}
		</div>
	);
};

export default HeroCarousel;