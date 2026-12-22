// data/photos/sampleAlbums.js
//
// TEST CONTENT for the photo page.
// These albums exist so the page can be looked at and tried before the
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
		width: 2000,
		height: 1500,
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
		slug: 'revolinski-log-home-tomahawk-wisconsin',
		title: 'The Revolinski log home',
		location: 'Tomahawk, Wisconsin',
		product: '10" D-log home',
		summary:
			'A log home in the woods near Tomahawk, Wisconsin, built with 10" D-logs, log trusses and purlins, and covered decks.',
		story: [
			'We built the log shell of this home with the owners, and they finished the rest themselves. The walls are 10" D-logs, with log trusses and purlins holding up the tall ceilings and covered decks wrapped in log work.',
			'Inside there are 3" thick slab stairs up to the loft, exposed log floor joists, and 2x8 tongue and groove for the loft floor and ceiling. The owners stained and caulked the outside, trimmed the windows and doors with wavy edge pine, and put up the 1x8 tongue and groove inside.',
		],
		// A line from the customer's Google review, with a link to the whole review.
		review: {
			quote: 'Our guests are taken aback by the beauty of our cabin.',
			name: 'Revolinski',
			url: 'https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2pkTWRsRmFlRjlWU0ZGdk9IQnROV3RUWjNoR1FuYxAB!2m1!1s0x880086d3ab82d0d1:0x538d38a8e21d0d04',
		},
		// When this job has a floor plan on the site, name it here and the page
		// shows a "See the floor plan" link:
		// floorPlan: { slug: 'sportsman-log-cabin', title: 'Sportsman Log Cabin' },
		photos: [
			photo('revolinski', 1, 788, 591, 'The front entry', 'Front entry of a D-log home near Tomahawk, Wisconsin, with a log truss over the steps and a covered deck'),
			photo('revolinski', 2, 1800, 1350, 'During the build: the covered deck and log trusses', 'D-log home under construction in the woods with log trusses and a covered deck on log posts'),
			photo('revolinski', 3, 1800, 1350, 'The covered deck', 'Covered deck on a D-log home with a tongue and groove ceiling and chairs along the log wall'),
		],
	},
	{
		slug: 'log-home-rhinelander-tomahawk-wisconsin',
		title: 'Log home on a wooded hillside',
		location: 'Rhinelander and Tomahawk area, Wisconsin',
		product: 'Complete log package',
		summary:
			'A log home with a walkout lower level, built by a repeat customer from one of our complete log packages: structural logs, half-log siding and full log tails.',
		story: [
			'This home was built by a repeat customer from one of our complete log packages. The package had all the logs for the house: the structural logs, half-log siding for the walls, and full log tails at the corners.',
			'He has built homes like it around Rhinelander and Tomahawk, Wisconsin.',
		],
		photos: [
			photo('loghome', 1, 800, 533, 'Front of the home', 'Front of a log home with log posts, a covered porch and a stone walkout lower level'),
			photo('loghome', 2, 800, 599, 'At dusk', 'Log home lit up at dusk, seen from the yard below'),
			photo('loghome', 3, 800, 533, 'Gable end with log posts', 'Gable end of a log home with log posts holding the porch roof'),
			photo('loghome', 4, 800, 533, 'Garage side', 'Garage side of a log home with two garage doors and log walls'),
			photo('loghome', 5, 800, 533, 'Covered porch and log corners', 'Covered porch of a log home with stacked log corners and a log post'),
			photo('loghome', 6, 800, 533, 'Log corners at the side entry', 'Close view of stacked log corners beside the side entry of a log home'),
			photo('loghome', 7, 800, 533, 'The porch', 'Porch of a log home with chairs along the log wall'),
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
			photo('rome', 1, 1800, 974, 'The lake side of the lodge', 'Lake side of a lodge with log siding on the wings, wavy edge siding on the tower, and board and batten at the foundation'),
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
	{
		slug: 'log-siding-cabin-remodel-st-louis-missouri',
		title: 'Log siding inside a cabin remodel',
		location: 'St. Louis, Missouri',
		product: 'Hand-hewn 2x8 tongue and groove log siding and trim',
		summary:
			'Hand-hewn 2" x 8" kiln dried, white pine, tongue and groove log siding on the inside walls of a cabin remodel, with trimmed windows and inside corners.',
		story: [
			'This cabin remodel used our hand-hewn 2" x 8" kiln dried, white pine, tongue and groove log siding on the inside walls. It was finished with a water-based clear acrylic.',
		],
		photos: [
			photo('stlouis', 1, 1800, 1350, 'A full wall, finished with a water-based clear acrylic', 'Inside wall covered in log siding with a clear finish'),
			photo('stlouis', 2, 1800, 1350, 'Trimmed windows', 'Room with log siding walls and wood trim around the windows and patio door'),
			photo('stlouis', 3, 1350, 1800, 'Inside corner', 'Inside corner where two log siding walls meet'),
			photo('stlouis', 4, 1350, 1800, 'Close up', 'Close view of log siding courses with a clear finish'),
			photo('stlouis', 5, 1800, 1350, 'Outlet block, by others or custom made', 'Electrical outlet set in a wood block in a log siding wall'),
		],
	},
	{
		slug: 'log-siding-lake-cottage-montello-wisconsin',
		title: 'Before and after: hand-hewn log siding on a lake cottage',
		location: 'Montello, Wisconsin',
		product: 'Hand-hewn 2x8 shiplap log siding and trim',
		summary:
			'A lake cottage that went from plain lap siding to our hand-hewn 2x8 shiplap log siding and trim.',
		story: [
			'This lake cottage had plain lap siding. The owner covered it with our hand-hewn 2x8 shiplap log siding and trim. It is an older job, and it shows what log siding can do for a cottage or cabin you already have.',
		],
		photos: [
			photo('montello', 1, 512, 384, 'After: the lake side', 'Lake cottage window wall covered in log siding'),
			photo('montello', 2, 512, 384, 'Before: the lake side', 'The same lake cottage in plain lap siding before the log siding'),
			photo('montello', 3, 512, 384, 'After: the door corner', 'Corner of a lake cottage with log siding and a trimmed door'),
			photo('montello', 4, 512, 384, 'Before: the cottage in lap siding', 'Lake cottage in plain lap siding before the log siding went on'),
		],
	},
	{
		slug: 'smooth-log-siding-home-union-city-pennsylvania',
		title: 'Smooth log siding on a home',
		location: 'Union City, Pennsylvania',
		product: 'Smooth 2x8 shiplap log siding',
		summary:
			'A two-story home on a hill, sided with our smooth 2x8 shiplap log siding over house wrap.',
		story: [
			'This home in Union City, Pennsylvania was sided with our smooth 2x8 shiplap log siding. The owners sent these photos, from the siding going on through the first winter.',
		],
		photos: [
			photo('pa', 1, 640, 480, 'In the fall, from the front', 'Two-story home with log siding and a wraparound deck in the fall'),
			photo('pa', 2, 640, 480, 'Deck side', 'Deck side of a home with log siding'),
			photo('pa', 3, 640, 480, 'Riders in the snow', 'Two riders on horses in the snow in front of a log sided home'),
			photo('pa', 4, 640, 480, 'In the winter', 'Log sided home with a covered entry in the snow'),
			photo('pa', 5, 640, 480, 'Front entry', 'Front entry and stairs of a log sided home'),
			photo('pa', 6, 640, 480, 'Siding going on over house wrap', 'Crew putting log siding on a home over house wrap'),
			photo('pa', 7, 640, 480, 'Gable end', 'Gable end of a home covered in log siding'),
			photo('pa', 8, 640, 480, 'Side and deck', 'Side of a log sided home with the deck'),
		],
	},
	{
		slug: 'log-siding-cabin-new-york',
		title: 'Log siding on a cabin',
		location: 'New York',
		product: 'Log siding',
		summary: 'A cabin in the woods in New York, sided with our log siding.',
		story: ['This cabin in New York was sided with our log siding.'],
		photos: [
			photo('newyork', 1, 480, 360, 'Wall and entry door', 'Cabin wall covered in log siding with an entry door'),
			photo('newyork', 2, 480, 360, 'Deck side', 'Deck side of a log sided cabin with a green metal roof'),
			photo('newyork', 3, 480, 360, 'Covered porch', 'Covered porch on a log sided cabin'),
			photo('newyork', 4, 480, 360, 'Side view', 'Side view of a log sided cabin on posts'),
		],
	},
	{
		slug: 'smooth-log-siding-home-windber-pennsylvania',
		title: 'Smooth log siding inside a home',
		location: 'Windber, Pennsylvania',
		product: 'Smooth 2x8 tongue and groove log siding and trim',
		summary:
			'Smooth 2" x 8" kiln dried, white pine, tongue and groove log siding on the inside walls of a home, with window trim and a clear coat.',
		story: [
			'This home used our smooth 2" x 8" kiln dried, white pine, tongue and groove log siding on the inside walls, with wood window trim and a clear coat.',
		],
		photos: [
			photo('windber', 1, 1280, 960, 'Window wall with trim', 'Dining area with smooth log siding walls and wood trim around large windows'),
			photo('windber', 2, 1280, 960, 'Living room', 'Living room with smooth log siding walls'),
			photo('windber', 3, 1280, 960, 'Smooth finish with a clear coat', 'Room with smooth log siding walls in a clear coat'),
		],
	},
];
