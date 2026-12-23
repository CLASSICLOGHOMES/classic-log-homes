import { fetchContent as fc } from '@/utils/cms/fetchContent';
import { FETCH_SITE_SETTINGS_QUERY as SETTINGS_Q } from '@/data/queries/settings/FETCH_SITE_SETTINGS_QUERY';

import PageContainer from '@/components/animations/PageContainer';
import NavigationContainer from '@/components/layout/navigation/NavigationContainer';
import PackageCalculator from '@/components/sections/calculator/PackageCalculator';

// The log package calculator, at the same address the old site used.
//
// MOCK-UP (Dec 2026): on a test copy only. Nothing on the site links here,
// and search engines are told to leave it alone until Jeff decides.

const TITLE = 'Log Home Package Calculator';
const DESCRIPTION =
	'Type in the size of your log home or cabin, pick a log, and get a ballpark price for the log package.';

export const metadata = {
	title: TITLE,
	description: DESCRIPTION,
	robots: { index: false, follow: false },
};

const CalculatorPage = async () => {
	const settings = await fc(SETTINGS_Q).catch(() => null);
	const phone = settings?.contact?.phone?.trim() || '715-887-2550';

	return (
		<>
			<NavigationContainer />
			<PageContainer>
				<div className='max-container space-y-2 pt-6 lg:space-y-3 lg:pt-10 3xl:pt-12'>
					<p className='rounded border border-dashed border-gold/70 px-1 py-0.5 text-paragraph-sm text-gold'>
						Mock-up for Jeff to try. This page is on a test copy only and nothing on the live site links to it.
					</p>

					<div className='space-y-0.75 lg:space-y-1'>
						<p className='text-overline text-gold'>Price Calculator</p>
						<h1>Log Home Package Calculator</h1>
						<p className='max-w-[48rem] text-paragraph-lg'>
							Type in the size of your building, pick a log, and see a ballpark for the log package. Change anything
							and the price follows.
						</p>
					</div>

					<PackageCalculator phone={phone} />
				</div>
			</PageContainer>
		</>
	);
};

export default CalculatorPage;
