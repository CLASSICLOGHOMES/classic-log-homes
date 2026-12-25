'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import LikeButton from './LikeButton';
import ShareButton from './ShareButton';

// The share and heart symbols for a page. They sit in the page as usual.
// Once they would scroll up under the header band, a second pair takes over
// in the same spot, just under the band, and comes and goes with it: gone on
// the way down the page, back on the way up. (StickyNavWrapper.js holds the
// place for them, #under-bar.)

const GAP = 12; // space between the band and the floating pair

const PageButtons = ({ path, title, label, event, thing }) => {
	const inPage = useRef(null);
	const [slot, setSlot] = useState(null);
	const [floating, setFloating] = useState(false);

	useEffect(() => {
		const place = document.getElementById('under-bar');
		if (!place) return undefined;
		setSlot(place);

		const check = () => {
			const el = inPage.current;
			// offsetParent is empty when this copy isn't on show (the home page
			// has one for phones and one for computers).
			const onShow = Boolean(el?.offsetParent);
			const band = place.parentElement.offsetHeight;
			setFloating(onShow && el.getBoundingClientRect().top < band + GAP);
		};
		check();
		window.addEventListener('scroll', check, { passive: true });
		window.addEventListener('resize', check);
		return () => {
			window.removeEventListener('scroll', check);
			window.removeEventListener('resize', check);
		};
	}, []);

	const pair = (where) => (
		<>
			<ShareButton
				round
				path={path}
				title={title}
				label={label}
				event={where ? `${event} (${where})` : event}
			/>
			<LikeButton path={path} thing={thing} />
		</>
	);

	return (
		<>
			<div ref={inPage} className={`flex gap-0.75 ${floating ? 'invisible' : ''}`}>
				{pair()}
			</div>
			{slot &&
				createPortal(
					<div
						className={`max-container justify-end gap-0.75 ${floating ? 'flex' : 'hidden'}`}
						style={{ paddingTop: GAP }}
					>
						<div className='pointer-events-auto flex gap-0.75'>{pair('Under Bar')}</div>
					</div>,
					slot,
				)}
		</>
	);
};

export default PageButtons;
