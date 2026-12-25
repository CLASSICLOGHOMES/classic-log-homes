'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';

// One share button. On a phone it opens the phone's own share sheet
// (text, Facebook, email...). On a computer it copies the link.
//
// `path` is the page to share, e.g. "/photos/some-album". Leave it out to
// share the page the visitor is on.

export async function shareLink({ path, title }) {
	const url = new URL(path || window.location.pathname, window.location.origin).href;

	// Phones and tablets: the built-in share sheet.
	const isTouch = window.matchMedia?.('(pointer: coarse)').matches;
	if (isTouch && navigator.share) {
		try {
			await navigator.share({ title, url });
			return 'shared';
		} catch (err) {
			if (err?.name === 'AbortError') return 'cancelled';
			// fall through to copying
		}
	}

	try {
		await navigator.clipboard.writeText(url);
		return 'copied';
	} catch {
		// Older browsers, or the clipboard is blocked: copy the old way.
		const box = document.createElement('textarea');
		box.value = url;
		box.setAttribute('readonly', '');
		box.style.position = 'fixed';
		box.style.opacity = '0';
		document.body.appendChild(box);
		box.select();
		let ok = false;
		try {
			ok = document.execCommand('copy');
		} catch {
			ok = false;
		}
		document.body.removeChild(box);
		return ok ? 'copied' : 'failed';
	}
}

export const ShareIcon = ({ className = 'size-1.25' }) => (
	<svg
		className={className}
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden='true'
	>
		<path d='M12 15V3M8 7l4-4 4 4' />
		<path d='M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7' />
	</svg>
);

const MESSAGES = {
	copied: 'Link copied',
	shared: 'Shared',
	failed: "Couldn't copy the link",
};

// `iconOnly` is the bare square with the arrow, for the phone menu bar. The
// words are still there for screen readers, and "Link copied" pops up under it.
const ShareButton = ({
	path,
	title,
	label = 'Share',
	event,
	iconOnly = false,
	className = '',
}) => {
	const [message, setMessage] = useState('');
	const timer = useRef(null);

	useEffect(() => () => clearTimeout(timer.current), []);

	const handleClick = async () => {
		const result = await shareLink({ path, title });
		if (event) track(`Share - ${event}`, { result });
		if (!MESSAGES[result]) return;

		setMessage(MESSAGES[result]);
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setMessage(''), 2500);
	};

	if (iconOnly) {
		return (
			<button
				type='button'
				onClick={handleClick}
				className={`relative -my-0.5 p-0.25 text-darkGold ${className}`}
			>
				<ShareIcon className='size-[1.6rem]' />
				<span className='sr-only'>{label}</span>
				<span
					aria-live='polite'
					className={
						message
							? 'absolute right-0 top-full z-10 mt-0.25 whitespace-nowrap rounded-sm bg-black px-0.75 py-0.25 text-paragraph-sm text-white'
							: 'sr-only'
					}
				>
					{message}
				</span>
			</button>
		);
	}

	return (
		<button
			type='button'
			onClick={handleClick}
			className={`inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-sm border border-white/40 px-1 py-0.5 text-button text-white transition-colors hover:border-gold hover:bg-gold hover:text-black ${className}`}
		>
			<ShareIcon />
			<span aria-live='polite'>{message || label}</span>
		</button>
	);
};

export default ShareButton;
