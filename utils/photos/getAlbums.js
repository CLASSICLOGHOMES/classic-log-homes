// utils/photos/getAlbums.js
//
// One place the photo pages get their albums from.
//
// Right now this hands back the sample albums in data/photos/sampleAlbums.js.
// When the albums are set up in Sanity Studio, only this file changes: it
// will read them from Sanity and hand them to the pages in the same shape.
//
// The shape every page expects:
//   album = { slug, title, location, product, summary, story[], credit?,
//             review?{ quote, name, url }, floorPlan?{ slug, title },
//             photos[{ src, thumb, width, height, caption, alt }] }

import { SAMPLE_ALBUMS, SAMPLE_PHOTOS_PAGE } from '@/data/photos/sampleAlbums';

export async function getPhotosPage() {
	return SAMPLE_PHOTOS_PAGE;
}

// Albums in the order they should show. The first photo is the cover.
export async function getAlbums() {
	return SAMPLE_ALBUMS.filter((album) => album.slug && album.photos?.length);
}

export async function getAlbum(slug) {
	const albums = await getAlbums();
	const index = albums.findIndex((album) => album.slug === slug);
	if (index < 0) return null;

	return {
		...albums[index],
		// For the "next job" link at the bottom of an album.
		next: albums.length > 1 ? albums[(index + 1) % albums.length] : null,
	};
}
