import Image from 'next/image';
import Link from 'next/link';
import ButtonLink from '@/components/ui/ButtonLink';

// One job on the photo page: cover picture, where it is, what it is.
// The cover is the first photo in the album.

const AlbumCard = ({ album, priority = false }) => {
	const cover = album.photos[0];
	const count = album.photos.length;

	return (
		<Link
			href={`/photos/${album.slug}`}
			className='group block space-y-0.75 lg:space-y-1.25'
			data-event={`Photo Album Card - ${album.title}`}
		>
			<div className='relative aspect-[4/3] w-full overflow-hidden rounded'>
				<Image
					src={cover.thumb}
					alt={cover.alt || album.title}
					fill
					unoptimized
					priority={priority}
					sizes='(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
					className='object-cover transition-transform duration-300 ease-out group-hover:scale-105'
				/>
				<span className='absolute bottom-0.5 right-0.5 rounded-sm bg-black/75 px-0.75 py-0.25 text-paragraph-sm font-[600]'>
					{count} {count === 1 ? 'photo' : 'photos'}
				</span>
			</div>

			<div className='space-y-0.5 lg:space-y-0.75 mr-1'>
				<p className='text-overline text-gold'>{album.location}</p>
				<h4>{album.title}</h4>
				{album.summary && <p className='text-paragraph'>{album.summary}</p>}
			</div>

			<ButtonLink
				as='span'
				variant='tertiary-on-dark'
				event={`Photo Album Card - ${album.title}`}
			>
				See the photos
			</ButtonLink>
		</Link>
	);
};

export default AlbumCard;
