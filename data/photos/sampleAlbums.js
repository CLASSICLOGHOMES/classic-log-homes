// data/photos/sampleAlbums.js
//
// TEST CONTENT for the photo page.
// These three albums exist so the page can be looked at and tried before the
// albums are set up in Sanity Studio. Once albums are added in the Studio,
// utils/photos/getAlbums.js reads them from there and this file (and the
// pictures in /public/photos-test) can be deleted.
//
// The wording here is sample wording for Jeff to correct.

const FOLDER = '/photos-test';

// name-01.jpg is the large picture, name-01-t.jpg is the small one for grids.
const photo = (name, n, width, height, caption, alt) => {
	const id = `${name}-${String(n).padStart(2, '0')}`;
	return {
		src: `${FOLDER}/${id}.jpg`,
		thumb: `${FOLDER}/${id}-t.jpg`,
		width,
		height,
		caption,
		alt,
	};
};

export const SAMPLE_PHOTOS_PAGE = {
	heading: 'Job Photos',
	intro:
		'Homes and cabins built or sided with logs from Classic Log Homes. Pick a job to see it up close.',
	// The big picture across the top of the photo page.
	featureImage: {
		src: `${FOLDER}/photos-banner.jpg`,
		width: 2400,
		height: 1368,
		alt: 'Lake lodge in Rome, Wisconsin with log siding, wavy edge siding and board and batten from Classic Log Homes',
	},
	seo: {
		title: 'Log Home and Log Siding Photos',
		description:
			'Photos of log homes, cabins and log siding jobs built with hand-peeled Wisconsin pine logs and siding from Classic Log Homes.',
	},
};

export const SAMPLE_ALBUMS = [
	{
		slug: 'full-log-home-northern-wisconsin',
		title: 'Full log home on a wooded hillside',
		location: 'Northern Wisconsin',
		product: 'Full log package',
		summary:
			'A full log home with a walkout lower level, built by a repeat customer from one of our log packages.',
		story: [
			'This home was built by a repeat customer from one of our full log packages.',
		],
		photos: [
			photo('loghome', 1, 800, 533, 'Front of the home', 'Front of a full log home with log posts, a covered porch and a stone walkout lower level'),
			photo('loghome', 2, 800, 599, 'At dusk', 'Full log home lit up at dusk, seen from the yard below'),
			photo('loghome', 3, 800, 533, 'Gable end with log posts', 'Gable end of a full log home with log posts holding the porch roof'),
			photo('loghome', 4, 800, 533, 'Garage side', 'Garage side of a full log home with two garage doors and log walls'),
			photo('loghome', 5, 800, 533, 'Covered porch and log corners', 'Covered porch of a log home with stacked log corners and a log post'),
			photo('loghome', 6, 800, 533, 'Log corners at the side entry', 'Close view of stacked log corners beside the side entry of a log home'),
			photo('loghome', 7, 800, 533, 'The porch', 'Porch of a full log home with chairs along the log wall'),
			photo('loghome', 8, 800, 533, 'Lower patio', 'Lower patio under the porch with log posts on stone bases'),
			photo('loghome', 9, 800, 533, 'Great room and loft', 'Great room of a log home with a log beam, loft railing and log walls'),
			photo('loghome', 10, 800, 533, 'Living room', 'Living room of a log home with a wood stove and tall log walls'),
			photo('loghome', 11, 800, 533, 'Dining area', 'Dining area of a log home with log walls and a log beam overhead'),
			photo('loghome', 12, 800, 533, 'Kitchen', 'Kitchen of a log home with wood cabinets and a log beam overhead'),
		],
	},
	{
		slug: 'log-siding-lake-home-mercer-wisconsin',
		title: 'Log siding on a lake home',
		location: 'Mercer, Wisconsin',
		product: 'Log siding and trim',
		summary:
			'A two-story lake home finished in 2024 with our log siding, log outside corners, and window and door trim.',
		story: [
			'This two-story lake home was sided in 2024 with our log siding, log outside corners, and window and door trim, over a stone base with a metal roof.',
		],
		photos: [
			photo('mercer', 1, 768, 576, 'Front of the home', 'Two-story lake home with log siding, a stone base and a metal roof'),
			photo('mercer', 2, 768, 576, 'Deck corner', 'Corner of a log sided lake home with an upper deck and stairs'),
			photo('mercer', 3, 768, 576, 'Garage side', 'Garage side of a lake home with log siding'),
			photo('mercer', 4, 768, 576, 'Covered entry', 'Covered front entry of a lake home with log siding on both sides'),
			photo('mercer', 5, 768, 576, 'Entry door and trim', 'Front door with wood trim set in a log siding wall'),
			photo('mercer', 6, 768, 576, 'Entry landing', 'Entry landing and stairs beside a log siding wall'),
			photo('mercer', 7, 768, 576, 'Side wall and entry roof', 'Side wall of a lake home with log siding, window trim and a covered entry'),
			photo('mercer', 8, 768, 576, 'Back wall', 'Back wall of a two-story home with log siding above a stone base'),
			photo('mercer', 9, 768, 576, 'Log corner under the deck', 'Log outside corner and window trim on a log sided lake home, under the deck'),
		],
	},
	{
		slug: 'lake-tower-lodge-rome-wisconsin',
		title: 'Log siding, wavy edge siding, and board and batten on a lake lodge',
		location: 'Rome, Wisconsin',
		product: 'Log siding, wavy edge siding and trim',
		summary:
			'Lake Tower Lodge on Lake Arrowhead: log siding on the wings, wavy edge siding on the tower, and board and batten below.',
		story: [
			'Lake Tower Lodge is a vacation rental and corporate retreat on Lake Arrowhead in Rome, Wisconsin. The outside uses log siding on the wings and wavy edge siding on the tower.',
			'The owner made the board and batten at the foundation from the same wavy edge siding.',
		],
		credit: {
			text: 'Stay at the lodge. Book direct at',
			label: 'laketowerlodge.com',
			url: 'https://laketowerlodge.com',
		},
		photos: [
			photo('rome', 1, 1800, 1350, 'The lake side of the lodge', 'Lake side of a lodge with log siding on the wings, wavy edge siding on the tower, and board and batten at the foundation'),
			photo('rome', 2, 1800, 1350, 'The whole lodge from the yard', 'Lake lodge with log siding seen from across the yard'),
			photo('rome', 3, 1800, 1350, 'The tower end', 'Tower end of a lake lodge with wavy edge siding on the tower and log siding on the wing'),
			photo('rome', 4, 1800, 1350, 'Log siding on the wing', 'Corner of a lodge wing with log siding, rough-sawn trim and timber rafter tails'),
			photo('rome', 5, 1350, 1800, 'Gable wall in log siding', 'Gable wall of a lodge covered in log siding with rough-sawn corner boards'),
			photo('rome', 6, 1350, 1800, 'Wavy edge siding on the tower', 'Tall tower wall covered in wavy edge siding'),
			photo('rome', 7, 1800, 1350, 'Log siding above, board and batten below', 'Log siding wall with a band board and board and batten below it'),
			photo('rome', 8, 1800, 1350, 'Log siding at the covered entry', 'Log siding on the walls of a covered entry'),
			photo('rome', 9, 1350, 1800, 'Log siding inside', 'Inside corner of a room finished in log siding'),
		],
	},
];
