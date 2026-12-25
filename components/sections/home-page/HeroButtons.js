import LikeButton from '@/components/sections/photos/LikeButton';
import ShareButton from '@/components/sections/photos/ShareButton';

// The share and heart symbols on the home page pictures, top right.
const HeroButtons = () => (
	<div className='flex gap-0.75'>
		<ShareButton
			round
			path='/'
			title='Classic Log Homes, Inc.'
			label='Share our website'
			event='Home - Hero'
		/>
		<LikeButton path='/' thing='our website' />
	</div>
);

export default HeroButtons;
