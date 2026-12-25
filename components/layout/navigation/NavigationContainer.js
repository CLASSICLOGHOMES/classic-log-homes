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
	const withPhotos = hasPhotos
		? savedLinks
		: buttonAt < 0
			? [...savedLinks, photosLink]
			: [...savedLinks.slice(0, buttonAt), photosLink, ...savedLinks.slice(buttonAt)];

	// The same for the price calculator: its link is added here, in code,
	// unless one is already in the menu.
	const hasCalculator = withPhotos.some((link) => link.url?.startsWith('/log-home-package-calculator'));
	const calculatorLink = { label: 'Calculator', url: '/log-home-package-calculator', isButton: false };
	const allLinks = hasCalculator ? withPhotos : [...withPhotos, calculatorLink];

	// The order of the links across the top, Jeff's choice (Dec 2026): what
	// visitors look for most comes first. A link not named here (About, when
	// it is added) follows these, and the Contact button is always last.
	// To change the order, change this list.
	const LINK_ORDER = ['floor plans', 'photos', 'calculator', 'reviews', 'how it works', 'support'];
	const place = (link) => {
		const i = LINK_ORDER.indexOf((link.label || '').trim().toLowerCase());
		return i === -1 ? LINK_ORDER.length : i;
	};
	const navlinks = allLinks
		.map((link, i) => ({ link, i }))
		.sort(
			(a, b) =>
				Number(Boolean(a.link.isButton)) - Number(Boolean(b.link.isButton)) ||
				place(a.link) - place(b.link) ||
				a.i - b.i,
		)
		.map(({ link }) => link);
	const logoUrl = data?.logo?.asset?.url || null;

	// The phone number shown in the band is the one in Site Settings.
	const phone = settings?.contact?.phone?.trim() || null;

	return (
		<StickyNavWrapper ownSpace={ownSpace}>
			<div className='bg-white border-b border-darkGold/30 shadow-[0_2px_14px_rgba(0,0,0,0.35)]'>
				<nav className='max-container xl:!px-2.5 py-0.5 lg:py-0.75'>
					{/* The other pages have their share button at the top of the page. */}
					<MobileNavbar
						navLinks={navlinks}
						logoUrl={logoUrl}
						phone={phone}
						showShare={ownSpace}
					/>
					<DesktopNavbar navLinks={navlinks} logoUrl={logoUrl} phone={phone} />
				</nav>
			</div>
		</StickyNavWrapper>
	);
};

export default NavigationContainer;
