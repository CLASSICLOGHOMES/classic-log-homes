import PageButtons from '@/components/sections/photos/PageButtons';

// The share and heart symbols on the home page pictures, top right.
const HeroButtons = () => (
	<PageButtons
		path='/'
		title='Classic Log Homes, Inc.'
		label='Share our website'
		event='Home - Hero'
		thing='our website'
	/>
);

export default HeroButtons;
