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
		'Homes and cabins built or sided with logs from Classic Log Homes, many of them do-it-yourself (DIY) builds by the owners. Pick a job to see it up close.',
	// The big picture across the top of the photo page.
	featureImage: {
		src: `${FOLDER}/photos-banner.jpg`,
		width: 2000,
		height: 1500,
		alt: 'Lake lodge in Rome, Wisconsin with log siding, wavy edge siding and board and batten from Classic Log Homes',
	},
	seo: {
		title: 'Log Home, DIY Cabin and Log Siding Photos',
		description:
			'Photos of log homes, DIY log cabins and log siding jobs built with hand-peeled Wisconsin pine logs and siding from Classic Log Homes.',
	},
};

export const SAMPLE_ALBUMS = [
	{
		slug: 'revolinski-log-home-tomahawk-wisconsin',
		title: 'The Revolinski Log Home – The Tomahawk',
		location: 'Tomahawk, Wisconsin',
		product: '10" D-log home, The Tomahawk plan, 28 x 44',
		summary:
			'A log home in the woods near Tomahawk, Wisconsin, built in 2013 and 2014 with 10" D-logs, log trusses and purlins, and covered decks. This is The Tomahawk plan.',
		story: [
			'The owners came to our showroom, saw the hand-scribed log work, and asked Jeff Glaza, the owner of Classic Log Homes, to build their home. Jeff had already decided to stop building and put his time into design and helping others build their own, but they talked him into one more. It is the last home he built for a customer.',
			'Jeff and his crew set up camp at the site, two and a half hours north, in the fall of 2013 and put up the shell: all the log work, the log trusses, the stairs and the roof, everything structural. By March 2014 it was up, roofed and insulated. The owners handled the permits and Jeff organized the trades.',
			'Bryan Hoffman, a roofer at the time who wanted to build his own log home, worked on all the log work and learned log building on this job. He went on to become one of our best builders. Jeff\'s friend Todd, who learned to hand scribe logs alongside Jeff, helped with the trusses and the log work into early fall. Jeff\'s brother, who owns Weather Control Heating & Cooling of Merrill, Wisconsin, did the heating and cooling, and Robin Myre Electrical Contracting of Tomahawk had the wires pulled and ready as the holes were drilled.',
			'The roof is built up over the log purlins: 2x8 tongue and groove for the ceiling, a synthetic roofing layer over that for water protection, horizontal 2x4s every 2 feet fastened to the purlins with timber screws, then 2x8 rafters on top filled with spray foam, with an air space under the roof sheathing.',
			'The owners took it from there and did the finish work themselves: the staining and caulking, the interior walls and doors, the kitchen cabinets, the railings, the wavy edge pine trim, and the 1x8 tongue and groove inside.',
			'The walls are 10" D-logs, with log trusses and purlins holding up the tall ceilings and covered decks wrapped in log work. Inside there are 3" thick slab stairs up to the loft, exposed log floor joists, and 2x8 tongue and groove for the loft floor.',
			'The owner and Jeff designed this home together. He knew the size he wanted and how he wanted the rooms, and they worked the plan back and forth until it was the way he wanted it. Jeff drew the plans and named the plan The Tomahawk. It is 28 x 44.',
			'The photos start with the finished home, then go back through the build. The floor plans at the end are The Tomahawk plan.',
		],
		// A link under the story to a business that worked on the job.
		credit: {
			text: 'Heating and cooling:',
			label: 'Weather Control Heating & Cooling, Merrill, Wisconsin',
			url: 'https://www.weathercontrolhtg.com',
		},
		// A line from the customer's Google review, with a link to the whole review.
		review: {
			quote: 'Our guests are taken aback by the beauty of our cabin.',
			name: 'Revolinski',
			url: 'https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2pkTWRsRmFlRjlWU0ZGdk9IQnROV3RUWjNoR1FuYxAB!2m1!1s0x880086d3ab82d0d1:0x538d38a8e21d0d04',
		},
		// When this job has a floor plan page on the site, name it here and the
		// page shows a "See the floor plan" link:
		// floorPlan: { slug: 'sportsman-log-cabin', title: 'Sportsman Log Cabin' },
		floorPlan: { slug: 'the-tomahawk', title: 'The Tomahawk' },
		photos: [
			photo('revolinski', 23, 960, 960, "The finished home", "D-log home near Tomahawk, Wisconsin with log trusses over a covered deck, seen from the lawn"),
			photo('revolinski', 24, 960, 960, "The front entry", "Front entry of a D-log home with a log truss over the steps"),
			photo('revolinski', 1, 1800, 1350, "From the side", "D-log home near Tomahawk, Wisconsin with a covered wraparound deck on log posts"),
			photo('revolinski', 3, 1800, 1350, "From the woods", "D-log home with log trusses and a covered deck seen through the trees"),
			photo('revolinski', 4, 1800, 1350, "The covered deck", "Covered deck on a D-log home with a tongue and groove ceiling"),
			photo('revolinski', 5, 1350, 1800, "Log posts and beams over the deck", "Log posts and beams holding the roof over a deck with a log railing"),
			photo('revolinski', 6, 1800, 1350, "Kitchen", "Kitchen in a D-log home with log walls and a tongue and groove ceiling"),
			photo('revolinski', 7, 1800, 1350, "Main-level bedroom", "Bedroom in a D-log home with flat log walls and a log bed"),
			photo('revolinski', 8, 1800, 1350, "Looking down from the loft", "View down the loft stairs in a log home"),
			photo('revolinski', 9, 1800, 1350, "The 3\" slab stairs going in", "Slab wood stair treads being built in a log home"),
			photo('revolinski', 10, 1800, 1350, "The build: setting a log truss", "Telehandler setting a log truss next to D-log walls"),
			photo('revolinski', 11, 1800, 1350, "The build: log walls up over the walkout", "D-log walls going up over a walkout lower level with deck piers"),
			photo('revolinski', 12, 1800, 1350, "The build: log trusses standing", "Log trusses standing on D-log walls with a lift beside the house"),
			photo('revolinski', 13, 1800, 1350, "The build: loft floor and gable truss", "Loft floor and a gable log truss during the build"),
			photo('revolinski', 14, 1800, 1350, "The build: rafters going on", "D-log home with rafters going on and a telehandler lifting material"),
			photo('revolinski', 15, 1800, 1350, "The build: roof boards", "Roof boards going on a D-log home"),
			photo('revolinski', 16, 1800, 1350, "The build: log frame for the covered deck", "Log posts and trusses framing the covered deck"),
			photo('revolinski', 17, 1800, 1350, "The build: first snow", "D-log home with the roof on and the first snow on the ground"),
			photo('revolinski', 18, 1800, 1350, "The build: fall colors", "Log home under construction seen through fall trees"),
			photo('revolinski', 19, 1132, 740, "The Tomahawk plan, 3D view", "3D drawing of the Tomahawk log home plan"),
			photo('revolinski', 20, 831, 719, "The Tomahawk plan: main floor", "Main floor plan of the Tomahawk log home"),
			photo('revolinski', 21, 872, 564, "The Tomahawk plan: loft", "Loft floor plan of the Tomahawk log home"),
			photo('revolinski', 22, 881, 572, "The Tomahawk plan: lower level", "Lower level floor plan of the Tomahawk log home"),
		],
	},
	{
		slug: 'larson-diy-log-home-danbury-wisconsin',
		title: 'The Larson DIY Log Home',
		location: 'Danbury, Wisconsin',
		product: 'DIY log home, 10" D-logs, our Webb Lake plan',
		summary:
			'A do-it-yourself (DIY) log home near Danbury, Wisconsin, built by the owners from our 10" D-log package.',
		story: [
			'This is a do-it-yourself build: the owners built this home themselves. We drew the plans and supplied the log package: 10" double-peeled D-logs for the outside walls, log truss and post logs, and cedar character posts for the back porch.',
			'The slab went in during the summer of 2013, the logs were delivered that October, and the roof was on the next spring. The photos start with the finished home, then go back through the build. The plan is our Webb Lake.',
		],
		review: {
			quote: 'The D-logs were easy to work with and stacked nicely.',
			name: 'Larson',
			url: 'https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT25sMFVGSjRNMFY1WWxKZlUxZ3pkM2d5VFhWRE5tYxAB!2m1!1s0x880086d3ab82d0d1:0x538d38a8e21d0d04',
		},
		photos: [
			photo('larson', 21, 1800, 926, "The finished home in winter", "D-log home with a log truss gable and a covered deck in the snow"),
			photo('larson', 13, 1800, 852, "Great room and stone fireplace", "Great room of a D-log home with a stone fireplace and log beams overhead"),
			photo('larson', 2, 1800, 1350, "Stained, with the back porch", "Stained D-log home with a covered back porch on log posts"),
			photo('larson', 3, 1800, 1350, "Porch roof and log brace", "Underside of a porch roof with a log brace on a stained log home"),
			photo('larson', 4, 1800, 1350, "From the driveway", "D-log home with a log truss gable over a walkout garage"),
			photo('larson', 5, 1800, 1350, "The build: slab with in-floor heat tubing", "Concrete slab forms with in-floor heat tubing laid out"),
			photo('larson', 6, 1800, 1350, "The build: logs delivered", "Truck load of logs and a forklift on the driveway"),
			photo('larson', 7, 1800, 1350, "The build: first log courses", "First courses of D-logs set on the foundation"),
			photo('larson', 14, 1800, 1350, "The build: a log corner cut on site", "First course of D-logs at a corner with a circular saw sitting on the log"),
			photo('larson', 15, 1800, 1350, "The build: inside the first walls", "Three men standing inside the first courses of 10 inch D-log walls"),
			photo('larson', 16, 1800, 1350, "The build: walls going up over the walkout", "D-log walls going up over a walkout lower level in late fall"),
			photo('larson', 8, 1800, 1350, "The build: walls up before winter", "D-log walls up over a walkout garage in the snow"),
			photo('larson', 9, 1800, 1350, "The build: roof trusses in the snow", "Roof trusses set on log walls in winter"),
			photo('larson', 10, 1800, 1350, "The build: log truss going up", "Forklift lifting at the log truss gable of a D-log home"),
			photo('larson', 19, 1800, 1350, "The build: rafters going on", "D-log home with a walkout lower level, a man walking across the porch while rafters are set with a telehandler"),
			photo('larson', 17, 1800, 1350, "The build: log posts and beam for the porch", "Log posts and a log beam framing a porch on a D-log home"),
			photo('larson', 11, 1800, 1350, "The build: roof on", "D-log home with the roof shingled"),
			photo('larson', 20, 1800, 1350, "Roof on, from the walkout side", "D-log home with the roof shingled and the porch on log posts, seen from the walkout side"),
			photo('larson', 18, 1800, 1350, "The build: fireplace going in", "Fireplace being framed inside a D-log home"),
			photo('larson', 12, 1800, 1350, "Log corners", "Side of a D-log home showing the stacked log corners in winter"),
		],
	},
	{
		slug: 'lange-diy-log-cabin-tony-wisconsin',
		title: 'The Lange DIY Log Cabin',
		location: 'Tony, Wisconsin',
		product: 'DIY log cabin, 10" double round logs',
		summary:
			'A do-it-yourself (DIY) log cabin on a lake near Tony, Wisconsin. The owners were not carpenters; they built it themselves on weekends from our 10" double round log package.',
		story: [
			'The owners were not carpenters, and they built this 30 x 40 cabin themselves, on weekends, over about a year. We went out, worked with them to get the first logs up, and they took it from there.',
			'The logs are our 10" double round log package, round inside and out. The photos start with the finished cabin, then go back through the build.',
			'The roof is engineered 10/12 scissors trusses, which are very do-it-yourself friendly on a log cabin. With a crane they go up quick, so you can get the cabin shelled in and dried in fast. They give the cabin its steep-pitch look and extra height, with room for the loft upstairs, a big overhang outside and good insulation. The ceiling inside runs at the same pitch as the roof, so the angled windows in the great room match it.',
		],
		review: {
			quote: 'We love our log cabin!',
			name: 'Lange',
			url: 'https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2xoMVRtaHZNMjh3TVZWa1ltNUlVRlp1T1RWQ05GRRAB!2m1!1s0x880086d3ab82d0d1:0x538d38a8e21d0d04',
		},
		photos: [
			photo('lange', 1, 1350, 1800, "The stone fireplace", "Stone fireplace between log walls in a finished log cabin"),
			photo('lange', 14, 1800, 1350, "The loft and gable windows", "Loft of a log cabin looking at the stone chimney and tall gable windows"),
			photo('lange', 13, 1455, 1800, "The finished cabin from the lake side", "Finished double round log cabin with a stone chimney up the gable and a deck facing the lake"),
			photo('lange', 15, 1800, 1350, "Kitchen", "Kitchen in a log cabin with log walls and the stone fireplace beyond"),
			photo('lange', 2, 1800, 1012, "Stained log wall", "Stained double round log wall with windows and stacked log corners"),
			photo('lange', 3, 1800, 1012, "Stain going on", "Close view of a double round log wall with fresh stain"),
			photo('lange', 4, 1800, 1350, "The build: log walls up on the hill", "Double round log cabin walls going up over a walkout lower level in the fall"),
			photo('lange', 5, 1800, 1350, "The build: a double round log on foam sill seal, with a kerf cut in it for the flashing", "End of a double round log sitting on foam sill seal on the subfloor, with a kerf cut in the log for flashing and the lake behind"),
			photo('lange', 6, 1800, 1350, "The build: logs on the deck, lake beyond", "Bundles of logs on the subfloor with a lake view"),
			photo('lange', 16, 1800, 1350, "The build: the first log corner", "First log corner set on the subfloor of a double round log cabin"),
			photo('lange', 18, 1350, 1800, "The build: Jeff and the owner after the first log corner", "Two men standing arm in arm behind the first log corner of a log cabin, fall colors behind"),
			photo('lange', 17, 1350, 1800, "The build: one of the owners cutting a notch", "Woman in a red sweatshirt cutting the kerfs for a notch in a log with a chainsaw, with the lake behind"),
			photo('lange', 7, 1800, 1350, "The build: log wall inside", "Inside of a log wall under a window with electrical boxes cut in"),
			photo('lange', 8, 1350, 1800, "The build: fireplace going in", "Fireplace being built between tall gable windows in a log cabin"),
			photo('lange', 9, 1800, 1350, "The build: slab stairs going in", "Slab wood stairs being built inside a log cabin"),
			photo('lange', 10, 1800, 1350, "The build: loft floor", "Loft floor going in under the roof trusses of a log cabin"),
			photo('lange', 11, 1800, 1350, "The build: the loft", "Loft of a log cabin with gable windows during the build"),
			photo('lange', 12, 640, 480, "Stairs to the loft", "Slab wood stairs to the loft in a log cabin"),
		],
	},
	{
		slug: 'log-home-rhinelander-tomahawk-wisconsin',
		title: 'Log Home on a Wooded Hillside',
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
		slug: 'tower-diy-log-cabin-comstock-wisconsin',
		title: 'The Tower: A DIY Log Cabin with 12" D-Logs',
		location: 'Comstock, Wisconsin',
		product: '12" D-log cabin, our Tower plan',
		summary:
			'A do-it-yourself (DIY) log cabin in northwest Wisconsin, built with big 12" D-logs, a windowed tower on top of the roof and a pine tree carved into the front door. This is our Tower plan.',
		story: [
			'The owner came to our showroom wanting really big logs, and he got them: 12" D-logs, 12" tall and about 12" thick, kiln-dried and double-peeled. We drew the plans with him in the spring and summer of 2012. We call the plan the Tower, for the windowed tower that sits on top of the roof.',
			'The package was 1,536 lineal feet of 12" D-logs for the walls, 12" log siding for the framed gables, a log tie beam, double-round log beams and joists for the loft, the log beams, ridge log and posts for the covered deck and carport, and 2x8 tongue and groove for the main and loft floors.',
			'The logs went out in two loads in August 2012 and he built it himself, with some help and a crane for the big lifts. The first logs went down in late August, the walls were up in September, and by the middle of October the roof was on and the tower was framed.',
			'Finishing it took years, and it turned out great: a green metal roof, a covered deck and carport on log posts, and a front door with a pine tree carved into it.',
			'The plan has an open living and dining room around a wood stove with a heated masonry bench, and a spiral stair around a log post up to the loft.',
			'The photos start with the finished cabin, then go back through the build in 2012. The drawing at the end is the main floor of our Tower plan.',
		],
		photos: [
			photo('tower', 1, 1800, 1350, 'The finished cabin in the fall', 'Log cabin with a windowed tower on the roof and a green metal roof, seen from below through bare trees'),
			photo('tower', 2, 1800, 750, 'Carport side', 'Log cabin with 12 inch D-log walls, a green metal roof, a rooftop tower and a carport on log posts'),
			photo('tower', 3, 1350, 1800, 'Front door with a carved pine tree', 'Wood front door with a pine tree carved into it, set in a 12 inch D-log wall'),
			photo('tower', 4, 1800, 1015, 'First logs on the deck, August 2012', '12 inch D-logs stacked on the floor deck with the first wall courses started'),
			photo('tower', 5, 1520, 1140, 'Walls going up', 'Builder checking a 12 inch D-log wall as it goes up'),
			photo('tower', 6, 1520, 1140, 'Looking down on the log walls', 'View from above of the log walls and loft beams of a cabin under construction'),
			photo('tower', 7, 1800, 1350, 'Crane setting the ridge beam', 'Crane lowering a ridge beam onto a 12 inch D-log cabin'),
			photo('tower', 8, 1800, 1350, 'Setting a tower wall', 'Crane lowering a framed tower wall onto the roof of a log cabin'),
			photo('tower', 9, 1800, 1350, 'Roof on, tower framed', 'Log cabin with the roof sheathed and the rooftop tower wrapped'),
			photo('tower', 10, 1800, 1350, 'From below, deck framing going on', 'Log cabin on a hillside with a walkout foundation and deck framing going on'),
			photo('tower', 11, 1199, 834, 'Main floor of our Tower plan', 'Main floor plan drawing of the Tower log cabin plan with living and dining room, kitchen, bedroom, bath, covered deck and carport'),
		],
	},
	{
		slug: 'log-siding-garage-addition-cambria-wisconsin',
		title: 'Log Siding to Match a Log Home',
		location: 'Cambria, Wisconsin',
		product: '6" natural log siding, extra thick, with log corners',
		summary:
			'A garage addition with a room above it, sided with our 6" natural log siding and log corners to match the log home it was added to.',
		story: [
			'The owner already had a log home built with 6" logs. When he added a garage with a room above it, he needed siding that would match the house. We made him 6" natural log siding in two thicknesses, double-peeled and kiln-dried: about 1,650 lineal feet of extra thick 3-1/2" x 6", and about 1,000 feet of 2x6.',
			'The corners are forty of our 6" double-round corner extensions, so the addition has log ends at the corners the same as the house. Inside, the room above the garage has a log collar tie, ridge logs and log rafters, a catwalk on log joists, and cedar log railings and spindles.',
			'This was before we shipped by semi. Jeff hauled it down on the equipment trailer behind the pickup in a couple of trips, the first one in May 2012.',
			'The owner did a really good job with it. By July the siding was on, and by that winter it was stained and finished, inside and out.',
			'The photos start with the finished addition, then the siding going on, then the logs arriving.',
		],
		photos: [
			photo('cambria', 1, 960, 720, 'The finished garage addition', 'Garage addition with stained log siding, log corners and two garage doors in winter'),
			photo('cambria', 2, 960, 720, 'The log home it was matched to', 'Log home with a covered porch and log railings in winter, with the log sided addition beside it'),
			photo('cambria', 3, 1280, 960, 'Siding on, July 2012', 'Log home with a new garage addition covered in fresh log siding'),
			photo('cambria', 4, 1280, 960, 'Gable end of the addition', 'Gable end of a garage addition with log siding and log corners'),
			photo('cambria', 5, 1280, 960, 'Log corners', 'Double-round log corner extensions stacked at the corner of a log sided garage'),
			photo('cambria', 6, 1280, 960, 'Back wall', 'Long wall of log siding with a window and an entry door'),
			photo('cambria', 7, 1280, 960, 'Around a window', 'Log siding fitted around a window'),
			photo('cambria', 8, 1280, 960, 'Hand-peeled surface up close', 'Close view of the hand-peeled surface of natural log siding'),
			photo('cambria', 9, 1280, 960, 'Log rafters and collar tie inside', 'Inside a room under construction with log rafters, a log collar tie and log siding on the walls'),
			photo('cambria', 10, 960, 720, 'The room above the garage, finished', 'Finished room above a garage with log walls, log railings and skylights'),
			photo('cambria', 11, 960, 720, 'Stairs with cedar log railing', 'Staircase with a cedar log railing and spindles under a log beam'),
			photo('cambria', 12, 1280, 960, 'Extra thick log siding before it went up', 'Stack of extra thick natural log siding pieces showing the flat backs'),
			photo('cambria', 13, 1280, 960, 'Loaded on the equipment trailer', 'Wrapped bundles of log siding on an equipment trailer behind a pickup'),
			photo('cambria', 14, 1280, 960, 'Arriving at the job, May 2012', 'Equipment trailer loaded with wrapped log siding in the driveway of a log home'),
		],
	},
	{
		slug: 'log-sign-posts-gatineau-park-canada',
		title: 'Log Posts for Park Entrance Signs',
		location: 'Gatineau Park, Quebec, Canada',
		product: 'Hand-peeled white pine logs',
		summary:
			'Hand-peeled white pine logs from Classic Log Homes, used as the posts for the entrance signs at Gatineau Park, near Ottawa, Canada.',
		story: [
			'Not every log we sell goes into a cabin. In the fall of 2010 Dymech Engineering Inc. of Greely, Ontario, near Ottawa, ordered 167 hand-peeled Wisconsin white pine logs from us to use as sign posts. They set the logs in black steel bases and hung the signs between them.',
			'The order called for clean, straight logs: peeled completely clean by hand, with the knots cut flush but the natural mound of the log left on, and every log sorted into one of three sizes, about 10", 12" and 18" across at the butt. Lengths ran from 8 feet to 24 feet, about 2,300 lineal feet in all.',
			'The logs were bundled five to eight at a time, marked by size and length, and went across the border on three truckloads in curtain-side trailers.',
			'These are the photos the customer sent back in 2011: the welcome sign and the Philippe Lake entrance sign at Gatineau Park, a single post sign, and a map kiosk with a roof.',
		],
		photos: [
			photo('gatineau', 1, 1024, 683, 'Welcome sign at the park entrance', 'Large Gatineau Park welcome sign in front of a rock face, held up by four peeled log posts in black steel bases'),
			photo('gatineau', 2, 1024, 768, 'Philippe Lake entrance', 'Philippe Lake entrance sign held up by four peeled log posts with boulders around it'),
			photo('gatineau', 3, 683, 1024, 'Single log post sign', 'Gatineau Park sign hung from one peeled log post in a black steel base beside a path'),
			photo('gatineau', 4, 1024, 768, 'Map kiosk with a roof', 'Map kiosk with a wood roof on two peeled log posts in a park'),
		],
	},
	{
		slug: 'diy-island-log-cabin-canada',
		title: 'DIY Log Cabin on an Island',
		location: 'Canada',
		product: '8" D-logs',
		summary:
			'A do-it-yourself (DIY) log cabin on an island in Canada. The owner took our 8" D-logs across the lake by boat and built it himself.',
		story: [
			'One man, one boat, a load of logs, and a whole lake to cross.',
			'These logs took the long way to get where they were going. The owner ordered 1,686 lineal feet of our 8" D-logs in 2008, hand-peeled with hewn corners. We shipped them to him in northern Michigan by semi.',
			'From there he hauled them up into Canada himself by truck and trailer, then took them across the lake to an island by boat, a few logs at a time. Then he built the cabin.',
			'The photos are his, from the summer and fall of 2011: logs crossing the lake in August, the roof going on in September, the cabin standing in October, and the door and windows in by the first of November.',
			'In the summer of 2018 he sent pictures of the finished cabin: the green roof on, flowers out front, and the inside all lived in.',
			'It is a good one to look at if you are thinking about building your own cabin somewhere hard to reach. Logs can go just about anywhere you are willing to take them.',
		],
		photos: [
			photo('island', 1, 640, 425, 'Logs going across the lake by boat', 'Boat crossing a lake with cabin logs laid across it'),
			photo('island', 2, 640, 359, 'Door and windows in, November 2011', 'Small log cabin in the woods with a green door and green window trim'),
			photo('island', 3, 640, 425, 'The cabin from below', 'Log cabin on posts among birch trees with an open porch and a board and batten gable'),
			photo('island', 4, 640, 480, 'Log roof from inside', 'Inside a log cabin under construction, looking up at log purlins, log rafters and a pine board ceiling'),
			photo('island', 6, 640, 480, 'The finished cabin', 'Finished log cabin with a green metal roof, green chairs on the porch and flowers out front'),
			photo('island', 7, 640, 480, 'The wall of windows', 'Side of a log cabin among birch trees with a row of green-trimmed windows'),
			photo('island', 8, 640, 480, 'Log corners and the window wall', 'Corner of a log cabin on piers showing the log ends and green-trimmed windows'),
			photo('island', 9, 640, 480, 'Dining table by the windows', 'Inside a log cabin, a pine dining table and chairs by green-trimmed windows with a loft ladder beside it'),
			photo('island', 10, 640, 480, 'The table from the other side', 'Inside a log cabin, a log-leg dining table under a hanging lamp with windows on two sides'),
			photo('island', 11, 640, 480, 'Woodstove and kitchen', 'Inside a log cabin, a black woodstove in front of a small kitchen with a white stove and refrigerator'),
			photo('island', 12, 640, 480, 'The bedroom', 'Looking from the main room of a log cabin into a bedroom with a small green-trimmed window'),
			photo('island', 13, 640, 480, 'The enclosed porch', 'Enclosed porch on a log cabin with a wide plank floor, a rocking chair and windows all around'),
			photo('island', 14, 640, 480, 'The porch, looking toward the door', 'Enclosed porch on a log cabin with the log wall on one side, windows on the other and a door at the end'),
			photo('island', 15, 640, 480, 'Log rafters and the loft ladder', 'Inside a log cabin looking up at log rafters and a log tie beam, with a ladder to the loft'),
			photo('island', 5, 640, 425, 'The lake', 'Calm lake at evening with forested hills reflected in the water'),
		],
	},
	{
		slug: 'log-siding-lake-home-mercer-wisconsin',
		title: 'Log Siding on a Lake Home',
		location: 'Mercer, Wisconsin',
		product: 'Hand-hewn 2x8 tongue and groove log siding, log corners and trim',
		summary:
			'A two-story lake home sided in 2024 with about 2,000 square feet of our hand-hewn 2" x 8" kiln dried, white pine, tongue and groove log siding, log outside corners, and window and door trim.',
		story: [
			'This two-story lake home was sided in 2024 with about 2,000 square feet (3,560 lineal feet) of our hand-hewn 2" x 8" kiln dried, white pine, tongue and groove log siding, over a stone base with a metal roof.',
			'The outside corners are our pre-notched natural log corners, the windows and doors are trimmed with matching hand-hewn 2x6, and the inside corners are hand-peeled 4x4.',
		],
		photos: [
			photo('mercer', 1, 768, 576, 'Front of the home', 'Two-story lake home with log siding, a stone base and a metal roof'),
			photo('mercer', 10, 1800, 1092, "The front entry in winter", "Front entry and deck of a log sided lake home in winter"),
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
		title: 'Log Siding, Wavy Edge Siding, and Board and Batten on a Lake Lodge',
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
		title: 'Log Siding Inside a Cabin Remodel',
		location: 'Catawissa, Missouri, near St. Louis',
		product: 'Hand-hewn 2x8 tongue and groove log siding and trim',
		summary:
			'Hand-hewn 2" x 8" kiln dried, white pine, tongue and groove log siding on the inside walls of a cabin remodel, with trimmed windows and inside corners.',
		story: [
			'This cabin remodel in Catawissa, Missouri, southwest of St. Louis, used about 1,250 lineal feet of our hand-hewn 2" x 8" kiln dried, white pine, tongue and groove log siding on the inside walls, with matching hand-hewn 2x4 trim and hand-peeled 4x4 inside corners. It was finished with a water-based clear acrylic.',
		],
		photos: [
			photo('stlouis', 1, 1800, 1350, 'A full wall, finished with a water-based clear acrylic', 'Inside wall covered in log siding with a clear finish'),
			photo('stlouis', 2, 1800, 1350, 'Trimmed windows', 'Room with log siding walls and wood trim around the windows and patio door'),
			photo('stlouis', 3, 1350, 1800, 'Inside corner', 'Inside corner where two log siding walls meet'),
			photo('stlouis', 4, 1350, 1800, 'Close up', 'Close view of log siding courses with a clear finish'),
			photo('stlouis', 5, 1800, 1350, 'Outlet block, by others or custom made', 'Electrical outlet set in a wood block in a log siding wall'),
			photo('stlouis', 6, 1350, 1800, "Siding run up to the lake door", "Hand-hewn log siding on an inside wall beside a sliding door looking out at a lake"),
			photo('stlouis', 7, 1800, 1350, "Lower level walls", "Hand-hewn log siding on lower level walls"),
		],
	},
	{
		slug: 'log-siding-lake-cottage-montello-wisconsin',
		title: 'Before and After: Hand-Hewn Log Siding on a Lake Cottage',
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
		title: 'Smooth Log Siding on a Home',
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
		title: 'Log Siding on a Cabin',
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
		title: 'Smooth Log Siding Inside a Home',
		location: 'Windber, Pennsylvania',
		product: 'Smooth 2x8 shiplap log siding',
		summary:
			'Smooth 2x8 shiplap log siding on the inside walls of a home, with window trim and a clear coat.',
		story: [
			'This home used about 800 lineal feet of our smooth 2x8 shiplap log siding on the inside walls, with wood window trim and a clear coat.',
		],
		photos: [
			photo('windber', 1, 1280, 960, 'Window wall with trim', 'Dining area with smooth log siding walls and wood trim around large windows'),
			photo('windber', 2, 1280, 960, 'Living room', 'Living room with smooth log siding walls'),
			photo('windber', 3, 1280, 960, 'Smooth finish with a clear coat', 'Room with smooth log siding walls in a clear coat'),
			photo('windber', 4, 1280, 960, "Dining corner", "Dining corner with smooth log siding walls, a log post and a log table"),
		],
	},
];
