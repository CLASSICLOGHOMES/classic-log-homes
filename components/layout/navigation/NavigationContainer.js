import MobileNavbar from '../../modals/MobileNavbar';
import DesktopNavbar from './DesktopNavbar';
import { fetchContent as fc } from '@/utils/cms/fetchContent';
import { FETCH_NAVIGATION_QUERY as Q } from '@/data/queries/navigation/FETCH_NAVIGATION_QUERY';
import StickyNavWrapper from './StickyNavWrapper';

const NavigationContainer = async () => {
	const data = await fc(Q);
	const savedLinks = data?.navLinks || [];

	// The menu comes from Sanity. Until a "Photos" link is added there, slip
	// one in ahead of the Contact button so the photo page can be reached.
	const hasPhotos = savedLinks.some((link) => link.url?.startsWith('/photos'));
	const buttonAt = savedLinks.findIndex((link) => link.isButton);
	const photosLink = { label: 'Photos', url: '/photos', isButton: false };
	const navlinks = hasPhotos
		? savedLinks
		: buttonAt < 0
			? [...savedLinks, photosLink]
			: [...savedLinks.slice(0, buttonAt), photosLink, ...savedLinks.slice(buttonAt)];
	const logoUrl = data?.logo?.asset?.url || null;

	return (
		<StickyNavWrapper>
			<nav className='px-1 py-0.5 bg-white/75 backdrop-blur-sm mt-1.25 mb-3 rounded'>
				<MobileNavbar navLinks={navlinks} logoUrl={logoUrl} />
				<DesktopNavbar navLinks={navlinks} logoUrl={logoUrl} />
			</nav>
		</StickyNavWrapper>
	);
};

export default NavigationContainer;

export const revalidate = 10;

