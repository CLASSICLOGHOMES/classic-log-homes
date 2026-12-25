'use client';

import { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';

/**
 * The header band. It is fixed to the top of the screen, slides away on
 * scroll-down and comes back on scroll-up, and is always there near the top
 * of the page.
 *
 * The band has a space of its own: a spacer the same height sits under it in
 * the page, so nothing starts behind it. On the home page (`ownSpace`) the
 * spacer is the full height of the band, so the pictures begin right under
 * it. The other pages already leave room at the top, so they only get a
 * small spacer on phones, where the band is taller than that room.
 *
 * `#under-bar` hangs just under the band and comes and goes with it. The
 * share and heart symbols float there (PageButtons.js).
 */
export default function StickyNavWrapper({ children, ownSpace = false }) {
	const [visible, setVisible] = useState(true);
	const [height, setHeight] = useState(null);
	const lastScrollY = useRef(0);
	const barRef = useRef(null);

	useEffect(() => {
		lastScrollY.current = window.scrollY;

		const handleScroll = () => {
			const currentScrollY = window.scrollY;
			const scrollingDown = currentScrollY > lastScrollY.current;
			const pastThreshold = currentScrollY > 140; // stay visible near the very top

			if (scrollingDown && pastThreshold) {
				setVisible(false);
			} else {
				setVisible(true);
			}

			lastScrollY.current = currentScrollY;
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	// Keep the spacer (and anything sized from --header-h) the band's real height.
	useEffect(() => {
		const el = barRef.current;
		if (!el) return;

		const measure = () => {
			const h = el.offsetHeight;
			setHeight(h);
			document.documentElement.style.setProperty('--header-h', `${h}px`);
		};

		measure();
		if (typeof ResizeObserver === 'undefined') return;
		const observer = new ResizeObserver(measure);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	return (
		<>
			<div
				ref={barRef}
				className={clsx(
					'fixed top-0 inset-x-0 z-50 transition-transform duration-300 ease-out',
					visible ? 'translate-y-0' : '-translate-y-[110%] pointer-events-none',
				)}
			>
				{children}
				<div
					id='under-bar'
					className={clsx(
						'pointer-events-none absolute inset-x-0 top-full transition-[opacity,visibility] duration-300',
						visible ? 'opacity-100' : 'invisible opacity-0',
					)}
				/>
			</div>

			{ownSpace ? (
				<div
					aria-hidden
					className='h-[6.25rem] lg:h-[5.75rem] xl:h-[6.25rem] min-[1400px]:h-[7rem] 2xl:h-[7.5rem] 3xl:h-[8.5rem]'
					style={height ? { height } : undefined}
				/>
			) : (
				<div aria-hidden className='h-[2rem] lg:h-0' />
			)}
		</>
	);
}
