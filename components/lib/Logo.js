import Image from 'next/image';
import Link from 'next/link';
// The eagle with "Classic Log Homes, Inc." in Amiri Bold, the same mark as the
// price guide and letterhead. Brown lettering for light backgrounds, cream
// lettering with the white-rimmed eagle for dark ones.
import logoDark from '@/public/images/classic-log-homes-eagle.png';
import logoLight from '@/public/images/classic-log-homes-eagle-white.png';

// `url` (a logo picked in Sanity) is accepted but not used: the logo is the
// two files above, so the header and footer always match.
const Logo = ({ className, white = false }) => {
	return (
		<Link href='/'>
			<div className='z-[9999]'>
				<Image
					src={white ? logoLight : logoDark}
					alt='Classic Log Homes, Inc.'
					className={className}
				/>
			</div>
		</Link>
	);
};

export default Logo;
