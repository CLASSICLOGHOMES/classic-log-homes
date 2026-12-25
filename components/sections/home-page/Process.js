import Link from 'next/link';
import Stagger, { StaggerItem } from '@/components/animations/Stagger';
import HeadingWithOverline from '@/components/ui/HeadingWithOverline';

// "our calculator" in a step's wording links to the calculator page.
const CALCULATOR_PHRASE = 'our calculator';

const StepDescription = ({ text = '' }) => {
	const at = text?.indexOf(CALCULATOR_PHRASE) ?? -1;
	if (at === -1) return text;

	const wordStart = at + 'our '.length;
	const wordEnd = at + CALCULATOR_PHRASE.length;

	return (
		<>
			{text.slice(0, wordStart)}
			<Link
				href='/log-home-package-calculator'
				className='text-gold hover:underline'
				data-event='How It Works - Calculator Link'
			>
				{text.slice(wordStart, wordEnd)}
			</Link>
			{text.slice(wordEnd)}
		</>
	);
};

const Process = ({ overline, heading, steps }) => {
	return (
		<div
			id='how-it-works'
			className='space-y-2 lg:space-y-4 scroll-mt-5.5 lg:scroll-mt-[7rem] 3xl:scroll-mt-10'
		>
			<HeadingWithOverline centered overline={overline} heading={heading} />
			<Stagger
				className='grid sm:grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-2.25'
				stagger={0.1}
				amount={0.15}
			>
				{steps.map((step, index) => (
					<StaggerItem key={index}>
						<p className='text-overline text-gold normal-case'>
							{`Step 0${index + 1}`}
						</p>
						<h4 className='mt-0.75 lg:mt-1 mb-0.75 lg:mb-1.25'>{step.title}</h4>
						<p className='text-paragraph'>
							<StepDescription text={step.description} />
						</p>
					</StaggerItem>
				))}
			</Stagger>
		</div>
	);
};

export default Process;
