import MobileNavbar from '../../modals/MobileNavbar';
import DesktopNavbar from './DesktopNavbar';
import { fetchContent as fc } from '@/utils/cms/fetchContent';
import { FETCH_NAVIGATION_QUERY as Q } from '@/data/queries/navigation/FETCH_NAVIGATION_QUERY';
import { FETCH_SITE_SETTINGS_QUERY as SETTINGS_Q } from '@/data/queries/settings/FETCH_SITE_SETTINGS_QUERY';
import StickyNavWrapper from './StickyNavWrapper';

// `ownSpace` is for the home page: the pictures start right under the band.
const NavigationContainer = async ({ ownSpace = false }) => {
	const [data, settings] = await Promise.all([fc(Q), fc(SETTINGS_Q).catch(() => null)]);
	// The top menu's Floor Plans link goes to the page that shows every plan,
	// not down the home page to the featured ones.
	const savedLinks = (data?.navLinks || []).map((link) =>
		link.url === '/#floor-plans' ? { ...link, url: '/floor-plans' } : link,
	);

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

	// The phone number shown in the band is the one in Site Settings.
	const phone = settings?.contact?.phone?.trim() || null;

	return (
		<StickyNavWrapper ownSpace={ownSpace}>
			<div className='bg-white border-b border-darkGold/30 shadow-[0_2px_14px_rgba(0,0,0,0.35)]'>
				<nav className='max-container xl:!px-2.5 py-0.5 lg:py-0.75'>
					<MobileNavbar navLinks={navlinks} logoUrl={logoUrl} phone={phone} />
					<DesktopNavbar navLinks={navlinks} logoUrl={logoUrl} phone={phone} />
				</nav>
			</div>
		</StickyNavWrapper>
	);
};

export default NavigationContainer;
