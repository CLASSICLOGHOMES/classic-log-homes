'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
	FaEnvelope,
	FaFacebook,
	FaFacebookMessenger,
	FaLink,
	FaPinterest,
	FaXTwitter,
	FaXmark,
} from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';

// The list that opens under a share button on a computer. Phones never see
// it; they get their own built-in share list.
//
// It hangs on the page itself, not inside the button, so nothing can cut it
// off (the picture on the Photos page, the footer, the full-screen photo).

const WIDTH = 256;
const GAP = 8;

const places = ({ url, title, image }) => {
	const u = encodeURIComponent(url);
	const t = encodeURIComponent(title);
	const both = encodeURIComponent(`${title}\n${url}`);

	return [
		{
			name: 'Facebook',
			Icon: FaFacebook,
			color: '#1877F2',
			href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
		},
		{
			// Facebook has no "fill this in" link for Messenger on a computer,
			// so the link is copied first and Messenger opens ready to paste.
			name: 'Messenger',
			note: 'Copies the link for you to paste',
			Icon: FaFacebookMessenger,
			color: '#0A7CFF',
			href: 'https://www.facebook.com/messages/',
			copyFirst: true,
		},
		{
			name: 'Gmail',
			Icon: SiGmail,
			color: '#EA4335',
			href: `https://mail.google.com/mail/?view=cm&fs=1&su=${t}&body=${both}`,
		},
		{
			name: 'Email',
			Icon: FaEnvelope,
			color: '#1E1E1E',
			href: `mailto:?subject=${t}&body=${both}`,
			sameTab: true,
		},
		{
			name: 'Pinterest',
			Icon: FaPinterest,
			color: '#BD081C',
			href: `https://www.pinterest.com/pin/create/button/?url=${u}&description=${t}${
				image ? `&media=${encodeURIComponent(image)}` : ''
			}`,
		},
		{
			name: 'X',
			Icon: FaXTwitter,
			color: '#1E1E1E',
			href: `https://x.com/intent/tweet?url=${u}&text=${t}`,
		},
	];
};

const ROW =
	'flex w-full items-center gap-0.75 border-t border-black/10 px-1 py-[0.6rem] text-left text-[1rem] font-[600] leading-tight text-black hover:bg-gold/25 focus-visible:bg-gold/25';

const ShareMenu = ({ anchor, url, title, heading = 'Share', copy, onPick, onClose }) => {
	const box = useRef(null);
	const [spot, setSpot] = useState(null);
	const [copied, setCopied] = useState('');

	// The picture other sites show for this page.
	const image =
		document.querySelector('meta[property="og:image"]')?.getAttribute('content') || '';

	// Under the button when there is room, over it when there isn't.
	useEffect(() => {
		const place = () => {
			const button = anchor.getBoundingClientRect();
			// The button slid away with the header band, or scrolled off the top.
			if (button.bottom <= 0 || getComputedStyle(anchor).visibility === 'hidden') {
				onClose();
				return;
			}
			const height = box.current?.offsetHeight || 0;
			const width = document.documentElement.clientWidth;
			const roomBelow = window.innerHeight - button.bottom - GAP;
			setSpot({
				top:
					roomBelow >= height || button.top < height + GAP
						? button.bottom + GAP
						: button.top - GAP - height,
				left: Math.max(GAP, Math.min(button.right - WIDTH, width - WIDTH - GAP)),
			});
		};
		place();
		box.current?.focus({ preventScroll: true });

		const outside = (e) => {
			if (!box.current?.contains(e.target) && !anchor.contains(e.target)) onClose();
		};
		const escape = (e) => {
			if (e.key !== 'Escape') return;
			e.stopPropagation();
			onClose();
			anchor.focus({ preventScroll: true });
		};

		window.addEventListener('scroll', place, { passive: true });
		window.addEventListener('resize', place);
		document.addEventListener('pointerdown', outside, true);
		document.addEventListener('keydown', escape, true);
		return () => {
			window.removeEventListener('scroll', place);
			window.removeEventListener('resize', place);
			document.removeEventListener('pointerdown', outside, true);
			document.removeEventListener('keydown', escape, true);
		};
	}, [anchor, onClose]);

	const copyRow = async () => {
		const ok = await copy(url);
		setCopied(ok ? 'Link copied' : "Couldn't copy the link");
		if (!ok) return;
		onPick('copied');
		setTimeout(onClose, 1200);
	};

	return createPortal(
		<div
			ref={box}
			role='dialog'
			aria-label={heading}
			tabIndex={-1}
			className='fixed overflow-hidden rounded-sm bg-snow shadow-lifted outline-none'
			style={{
				width: WIDTH,
				top: spot?.top ?? 0,
				left: spot?.left ?? 0,
				visibility: spot ? 'visible' : 'hidden',
				zIndex: 10000,
			}}
		>
			<div className='flex items-center justify-between py-0.5 pl-1 pr-0.5'>
				<span className='text-[0.95rem] font-[700] text-darkGold'>{heading}</span>
				<button
					type='button'
					onClick={onClose}
					aria-label='Close'
					className='p-0.5 text-black hover:text-darkGold'
				>
					<FaXmark className='size-1.25' />
				</button>
			</div>

			{places({ url, title, image }).map(
				({ name, note, Icon, color, href, copyFirst, sameTab }) => (
					<a
						key={name}
						href={href}
						{...(sameTab ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
						onClick={() => {
							if (copyFirst) copy(url);
							onPick(name);
							onClose();
						}}
						className={ROW}
					>
						<Icon className='size-1.5 shrink-0' style={{ color }} aria-hidden='true' />
						<span>
							{name}
							{note && (
								<span className='block text-[0.78rem] font-[500] text-black/70'>
									{note}
								</span>
							)}
						</span>
					</a>
				),
			)}

			<button type='button' onClick={copyRow} className={ROW}>
				<FaLink className='size-1.5 shrink-0' aria-hidden='true' />
				<span aria-live='polite'>{copied || 'Copy link'}</span>
			</button>
		</div>,
		document.body,
	);
};

export default ShareMenu;
