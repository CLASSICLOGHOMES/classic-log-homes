import { fetchContent as fc } from '@/utils/cms/fetchContent';
import { FETCH_SITE_SETTINGS_QUERY as SETTINGS_Q } from '@/data/queries/settings/FETCH_SITE_SETTINGS_QUERY';

import PageContainer from '@/components/animations/PageContainer';
import NavigationContainer from '@/components/layout/navigation/NavigationContainer';
import PackageCalculator from '@/components/sections/calculator/PackageCalculator';
import ShareButton from '@/components/sections/photos/ShareButton';

// The log package calculator, at the same address the old site used.

const TITLE = 'Log Home Package Calculator';
const DESCRIPTION =
	'Type in the size of your log home or cabin, pick a log, and get a ballpark price for the log package.';

export const metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: '/log-home-package-calculator' },
};

const CalculatorPage = async () => {
	const settings = await fc(SETTINGS_Q).catch(() => null);
	const phone = settings?.contact?.phone?.trim() || '715-887-2550';

	return (
		<>
			<NavigationContainer />
			<PageContainer>
				<div className='max-container space-y-2 pt-6 lg:space-y-3 lg:pt-10 3xl:pt-12'>
					<div className='space-y-0.75 lg:space-y-1'>
						<div className='flex items-center justify-between gap-1'>
							<p className='text-overline text-gold'>Price Calculator</p>
							<ShareButton
								round
								label='Share the calculator'
								path='/log-home-package-calculator'
								title={`${TITLE} | Classic Log Homes`}
								event='Calculator'
							/>
						</div>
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
