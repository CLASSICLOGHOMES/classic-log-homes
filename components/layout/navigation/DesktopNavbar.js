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
		<div className='hidden lg:flex items-center w-full gap-1.5'>
			{/* The logo is as large as the band allows next to the links, and the
			    phone line sits right under the name so the eye finds it there. */}
			<div className='flex flex-col lg:w-[21rem] xl:w-[30rem] min-[1400px]:w-[38rem] 2xl:w-[44rem] 3xl:w-[54rem]'>
				<Logo className='w-full h-auto' url={logoUrl} />
				{phone && (
					<a
						href={`tel:+1${phoneDigits}`}
						onClick={() => handleNavClick('Phone', `tel:+1${phoneDigits}`)}
						className='block pl-[28.5%] -mt-[0.1rem] whitespace-nowrap font-default text-[0.9rem] xl:text-[1.05rem] min-[1400px]:text-[1.2rem] 2xl:text-[1.3rem] 3xl:text-[1.5rem] leading-tight font-[700] text-darkGold hover:underline'
					>
						Text or call {phone} (text preferred)
					</a>
				)}
			</div>

			<div className='ml-auto flex flex-col items-end gap-0.5'>
				<nav className='flex gap-1.25 xl:gap-1.5 2xl:gap-1.75 items-center'>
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
