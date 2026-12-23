'use client';

import { track } from '@vercel/analytics';
import Logo from '@/components/lib/Logo';

const DesktopNavbar = ({ navLinks, logoUrl, phone }) => {
	const mainLinks = navLinks.filter((link) => !link.isButton);
	const contactLink = navLinks.find((link) => link.isButton);

	const handleNavClick = (label, url) => {
		track(`CTA Click - Navbar - ${label}`, { destination: url, buttonText: label });
	};

	const phoneDigits = phone ? phone.replace(/\D/g, '') : '';

	return (
		<div className='hidden lg:flex items-center w-full gap-1.5 xl:gap-[7rem]'>
			{/* The logo takes all the room the links leave, so it is as large as
			    the band allows on every screen, up to a limit on very wide ones.
			    The phone line sits right under the name so the eye finds it there.
			    On wide screens the band's side margins are tighter than the page's
			    and the freed room is left open between the logo and the links, as
			    a place for more links (About and so on). When a link is added,
			    take its width off the xl gap above. */}
			<div className='flex min-w-0 flex-1 flex-col max-w-[60rem]'>
				<Logo className='w-full h-auto' url={logoUrl} />
				{phone && (
					<a
						href={`tel:+1${phoneDigits}`}
						onClick={() => handleNavClick('Phone', `tel:+1${phoneDigits}`)}
						className='block pl-[28.5%] whitespace-nowrap text-paragraph-sm font-[700] text-black hover:underline'
					>
						Text or call {phone} (text preferred)
					</a>
				)}
			</div>

			<div className='ml-auto flex shrink-0 flex-col items-end gap-0.5'>
				<nav className='flex gap-0.75 xl:gap-1 2xl:gap-1.25 3xl:gap-1.5 items-center'>
					{mainLinks.map((link, index) => (
						<a
							key={index}
							href={link.url}
							onClick={() => handleNavClick(link.label, link.url)}
							className='block whitespace-nowrap text-paragraph font-[700] text-black transition-all duration-200 cursor-pointer hover:text-darkGold'
						>
							{link.label}
						</a>
					))}
					{contactLink && (
						<a
							href={contactLink.url}
							onClick={() => handleNavClick(contactLink.label, contactLink.url)}
							className='block whitespace-nowrap text-paragraph font-[700] transition-all duration-200 cursor-pointer bg-black text-white hover:bg-white hover:text-black border border-black/0 hover:border-black px-1 py-0.5 rounded-sm'
						>
							{contactLink.label}
						</a>
					)}
				</nav>
			</div>
		</div>
	);
};

export default DesktopNavbar;
