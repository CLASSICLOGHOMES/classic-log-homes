'use client';

import { useCallback, useState } from 'react';
import { track } from '@vercel/analytics';

import ShareMenu from './ShareMenu';
import { sendAttaboy } from './LikeButton';

// One share button. On a phone it opens the phone's own share list (text,
// Facebook, Messenger...). On a computer it opens our list (ShareMenu.js).
//
// `path` is the page to share, e.g. "/photos/some-album".
// How it looks:
//   (nothing)   a gold box with words
//   round       a gold circle with the square and arrow, like the heart
//   iconOnly    the bare square and arrow, for the phone menu bar

const copyText = async (text) => {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		// Older browsers, or the clipboard is blocked: copy the old way.
		const box = document.createElement('textarea');
		box.value = text;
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
		return ok;
	}
};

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

// Hand `share` to a button's onClick and put `menu` on the page.
export function useShare({ path, title, heading, event }) {
	const [open, setOpen] = useState(null); // { anchor, url }
	const close = useCallback(() => setOpen(null), []);

	const done = (result) => {
		if (event) track(`Share - ${event}`, { result });
		sendAttaboy(new URL(path, window.location.origin).pathname, 'share');
	};

	const share = async (e) => {
		if (open) return close();

		const anchor = e.currentTarget;
		const url = new URL(path, window.location.origin).href;

		// Phones and tablets: the built-in share list.
		if (window.matchMedia?.('(pointer: coarse)').matches && navigator.share) {
			try {
				await navigator.share({ title, url });
				done('shared');
				return undefined;
			} catch (err) {
				if (err?.name === 'AbortError') return undefined;
				// no luck with the phone's list: fall through to ours
			}
		}
		setOpen({ anchor, url });
		return undefined;
	};

	const menu = open ? (
		<ShareMenu
			anchor={open.anchor}
			url={open.url}
			title={title}
			heading={heading}
			copy={copyText}
			onPick={done}
			onClose={close}
		/>
	) : null;

	return { share, menu };
}

const LOOKS = {
	box: 'inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-sm border border-gold px-1 py-0.5 text-button text-gold transition-colors hover:bg-gold hover:text-black',
	round: 'inline-flex size-[2.75rem] shrink-0 items-center justify-center rounded-full bg-gold text-black shadow-card transition-colors [@media(hover:hover)]:hover:bg-white',
	bare: '-my-0.5 p-0.25 text-darkGold',
};

const ShareButton = ({
	path,
	title,
	label = 'Share',
	event,
	round = false,
	iconOnly = false,
	className = '',
}) => {
	const { share, menu } = useShare({ path, title, heading: label, event });
	const look = round ? 'round' : iconOnly ? 'bare' : 'box';

	return (
		<>
			<button
				type='button'
				onClick={share}
				title={look === 'box' ? undefined : label}
				className={`${LOOKS[look]} ${className}`}
			>
				<ShareIcon className={{ box: 'size-1.25', round: 'size-1.5', bare: 'size-[1.6rem]' }[look]} />
				<span className={look === 'box' ? '' : 'sr-only'}>{label}</span>
			</button>
			{menu}
		</>
	);
};

export default ShareButton;
