'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import 'yet-another-react-lightbox/plugins/captions.css';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import 'yet-another-react-lightbox/plugins/counter.css';

import { shareLink, ShareIcon } from './ShareButton';

// The photo grid on an album page. Small pictures are all cropped to one
// shape so the grid is tidy; clicking one opens the whole, uncropped photo
// as large as the screen allows, with arrows, zoom and full screen.

const GOLD = '#CFA240';
const CHARCOAL = 'rgba(30, 30, 30, 0.96)';

// A link to one photo looks like /photos/album-name?photo=3
const photoNumberFromAddress = (count) => {
	const value = Number(new URLSearchParams(window.location.search).get('photo'));
	return Number.isInteger(value) && value >= 1 && value <= count ? value - 1 : -1;
};

const AlbumGallery = ({ photos = [], albumTitle, albumPath }) => {
	const [index, setIndex] = useState(-1); // -1 = closed
	const [shareNote, setShareNote] = useState('');
	const noteTimer = useRef(null);

	// Open straight to a photo when the visitor arrived by a photo link.
	useEffect(() => {
		const fromAddress = photoNumberFromAddress(photos.length);
		if (fromAddress >= 0) setIndex(fromAddress);
		return () => clearTimeout(noteTimer.current);
	}, [photos.length]);

	const slides = photos.map((photo) => ({
		src: photo.src,
		width: photo.width,
		height: photo.height,
		alt: photo.alt || photo.caption || albumTitle,
		description: photo.caption,
	}));

	const sharePhoto = async () => {
		const result = await shareLink({
			path: `${albumPath}?photo=${index + 1}`,
			title: albumTitle,
		});
		const note = { copied: 'Link copied', failed: "Couldn't copy the link" }[result];
		if (!note) return;
		setShareNote(note);
		clearTimeout(noteTimer.current);
		noteTimer.current = setTimeout(() => setShareNote(''), 2500);
	};

	return (
		<>
			<ul className='grid grid-cols-2 gap-0.75 md:grid-cols-3 lg:gap-1.25 2xl:grid-cols-4'>
				{photos.map((photo, i) => (
					<li key={photo.src}>
						<button
							type='button'
							onClick={() => setIndex(i)}
							className='group block w-full text-left'
							aria-label={`Open photo ${i + 1} of ${photos.length}: ${photo.caption || photo.alt || ''}`}
						>
							<span className='relative block aspect-[4/3] overflow-hidden rounded-sm bg-white/5'>
								<Image
									src={photo.thumb}
									alt={photo.alt || photo.caption || ''}
									fill
									unoptimized
									priority={i < 4}
									sizes='(min-width: 1536px) 25vw, (min-width: 768px) 33vw, 50vw'
									className='object-cover transition-transform duration-300 ease-out group-hover:scale-105'
								/>
							</span>
							{photo.caption && (
								<span className='mt-0.5 block text-paragraph-sm text-white/80'>
									{photo.caption}
								</span>
							)}
						</button>
					</li>
				))}
			</ul>

			<Lightbox
				open={index >= 0}
				close={() => setIndex(-1)}
				index={Math.max(index, 0)}
				slides={slides}
				on={{ view: ({ index: current }) => setIndex(current) }}
				plugins={[Zoom, Fullscreen, Captions, Counter]}
				carousel={{ finite: false, padding: '8px', imageFit: 'contain' }}
				zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
				captions={{ descriptionTextAlign: 'center', descriptionMaxLines: 3 }}
				counter={{ container: { style: { top: 0, bottom: 'unset' } } }}
				animation={{ fade: 300, swipe: 400 }}
				toolbar={{
					buttons: [
						<button
							key='share'
							type='button'
							className='yarl__button'
							onClick={sharePhoto}
							aria-label='Share this photo'
							title='Share this photo'
							style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
						>
							<ShareIcon className='size-1.5' />
							{shareNote && (
								<span style={{ fontSize: '14px', fontWeight: 600 }} aria-live='polite'>
									{shareNote}
								</span>
							)}
						</button>,
						'zoom',
						'fullscreen',
						'close',
					],
				}}
				styles={{
					root: {
						'--yarl__color_backdrop': CHARCOAL,
						'--yarl__color_button': '#FFF8E3',
						'--yarl__color_button_active': GOLD,
						'--yarl__slide_captions_container_background': 'rgba(30, 30, 30, 0.75)',
						'--yarl__navigation_button_size': '44px',
					},
				}}
			/>
		</>
	);
};

export default AlbumGallery;
