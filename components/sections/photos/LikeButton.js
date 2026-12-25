'use client';

import { useEffect, useRef, useState } from 'react';

// The heart. Tap it to like a page, tap it again to take it back.
//
// The visitor's own browser remembers which pages they liked, so the heart is
// still filled in when they come back. The count is kept by /api/attaboy and
// only shows on the owner's page.

const STORE = 'clh-likes';

// A page can show the same heart twice (in the page and under the header
// band). When one changes it tells the others.
const CHANGED = 'clh-like-changed';

const readLikes = () => {
	try {
		return JSON.parse(window.localStorage.getItem(STORE)) || {};
	} catch {
		return {};
	}
};

const rememberLike = (path, liked) => {
	try {
		const likes = readLikes();
		if (liked) likes[path] = 1;
		else delete likes[path];
		window.localStorage.setItem(STORE, JSON.stringify(likes));
	} catch {
		// Private windows can refuse to remember. The like still counts.
	}
};

export async function sendAttaboy(page, what) {
	try {
		const res = await fetch('/api/attaboy', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ page, what }),
			keepalive: true,
		});
		return res.ok;
	} catch {
		return false;
	}
}

const LikeButton = ({ path, thing = 'this', className = '' }) => {
	const [liked, setLiked] = useState(false);
	const busy = useRef(false);

	useEffect(() => {
		setLiked(Boolean(readLikes()[path]));
		const follow = (e) => {
			if (e.detail.path === path) setLiked(e.detail.liked);
		};
		window.addEventListener(CHANGED, follow);
		return () => window.removeEventListener(CHANGED, follow);
	}, [path]);

	const handleClick = async () => {
		if (busy.current) return;
		busy.current = true;

		const next = !liked;
		const show = (value) => {
			rememberLike(path, value);
			window.dispatchEvent(
				new CustomEvent(CHANGED, { detail: { path, liked: value } }),
			);
		};
		show(next);
		// If it didn't get counted, don't say it did.
		if (!(await sendAttaboy(path, next ? 'like' : 'unlike'))) show(!next);
		busy.current = false;
	};

	const words = liked ? `You like ${thing}` : `Like ${thing}`;

	return (
		<button
			type='button'
			onClick={handleClick}
			aria-pressed={liked}
			title={words}
			className={`inline-flex size-[2.75rem] shrink-0 items-center justify-center rounded-full bg-gold text-black shadow-card transition-colors [@media(hover:hover)]:hover:bg-white ${className}`}
		>
			<svg
				className={`size-1.5 transition-transform duration-300 ${liked ? 'scale-110' : ''}`}
				viewBox='0 0 24 24'
				fill={liked ? '#A3150F' : 'none'}
				stroke={liked ? '#A3150F' : 'currentColor'}
				strokeWidth='2'
				strokeLinejoin='round'
				aria-hidden='true'
			>
				<path d='M12 20.5C5.5 15.8 2.5 12.4 2.5 8.7 2.5 5.9 4.7 3.8 7.4 3.8c1.8 0 3.5.9 4.6 2.6 1.1-1.7 2.8-2.6 4.6-2.6 2.7 0 4.9 2.1 4.9 4.9 0 3.7-3 7.1-9.5 11.8Z' />
			</svg>
			<span className='sr-only'>{words}</span>
		</button>
	);
};

export default LikeButton;
