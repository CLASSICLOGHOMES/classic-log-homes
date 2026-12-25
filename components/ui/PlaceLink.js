'use client';

// components/ui/PlaceLink.js
//
// A link inside a sentence on the home page. On a computer it opens in a new
// tab, so people don't lose their place in the reading. On a phone or tablet
// it opens in the same tab, where the back button brings them right back.

import { useEffect, useState } from 'react';
import Link from 'next/link';

const PlaceLink = ({ href, event, className = 'text-gold hover:underline', children }) => {
	const [newTab, setNewTab] = useState(false);

	useEffect(() => {
		// A mouse means a computer; a finger means a phone or tablet.
		setNewTab(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
	}, []);

	return (
		<Link
			href={href}
			className={className}
			data-event={event}
			{...(newTab ? { target: '_blank', rel: 'noopener' } : {})}
		>
			{children}
		</Link>
	);
};

export default PlaceLink;
