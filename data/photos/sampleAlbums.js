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

// Photos kept in Sanity instead of in /public/photos-test. These came from
// customers' own Google reviews. The id is the picture's file id in Sanity,
// which ends with its size (for example ...-2048x1536).
const SANITY_CDN = 'https://cdn.sanity.io/images/jeiwl3td/production';
const sanityPhoto = (id, caption, alt) => {
	const [w, h] = id.split('-').pop().split('x').map(Number);
	const scale = Math.min(1, 1800 / Math.max(w, h));
	return {
		src: `${SANITY_CDN}/${id}.jpg?w=1800&h=1800&fit=max&q=82`,
		thumb: `${SANITY_CDN}/${id}.jpg?w=720&h=540&fit=crop&q=80`,
		width: Math.round(w * scale),
		height: Math.round(h * scale),
		caption,
		alt,
	};
};

const GOOGLE_REVIEW = (reviewId) =>
	`https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1s${reviewId}!2m1!1s0x880086d3ab82d0d1:0x538d38a8e21d0d04`;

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
			'Bryan Hoffman, owner of Hoffman Construction and Electric, was a roofer at the time and wanted to build his own log home. He worked on all the log work and learned log building on this job. Since then he has built his own log home, plus several high-end log homes from our packages in northern Wisconsin, all on popular lakes, and his work is immaculate. One of them is on Airbnb, so you can stay in it and see for yourself. Jeff\'s friend Todd, who learned to hand scribe logs alongside Jeff, helped with the trusses and the log work into early fall. Jeff\'s brother, who owns Weather Control Heating & Cooling of Merrill, Wisconsin, did the heating and cooling, and Robin Myre Electrical Contracting of Tomahawk had the wires pulled and ready as the holes were drilled.',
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
			photo('revolinski', 25, 960, 960, "The finished home", "D-log home near Tomahawk, Wisconsin with log trusses over a covered deck, seen from the lawn"),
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
			photo('revolinski', 26, 1800, 1350, "The build: Bryan Hoffman cutting a log", "Log builder cutting the end of a hand-peeled log with a chainsaw at a log home build"),
			photo('revolinski', 27, 1800, 1350, "The build: the first 2x8 tongue and groove boards on the roof", "Builder on a log home roof fastening 2x8 tongue and groove boards over the log purlins"),
			photo('revolinski', 28, 1800, 1350, "The build: 2x8 tongue and groove going up over the log purlins", "2x8 tongue and groove roof boards going on over log purlins and log trusses"),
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
			'The foundation went in during the summer of 2013, the logs were delivered that October, and the roof was on the next spring. The photos start with the finished home, then go back through the build. The plan is our Webb Lake.',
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
			'The roof is engineered 10/12 parallel chord trusses, which are very do-it-yourself friendly on a log cabin. With a crane they go up quick, so you can get the cabin shelled in and dried in fast. The ceiling runs at the same pitch as the roof, so the tops of the big great room windows follow the roof line. You can see it in the lake-side photo. There\'s room for a loft upstairs, big overhangs outside, and plenty of insulation. Jeff likes to use them in his plans.',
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
		slug: 'sportsman-log-cabin-new-york',
		title: 'The Sportsman: A 24 x 30 Log Cabin with a Loft',
		location: 'New York',
		product: '8" double round log cabin, The Sportsman plan, 24 x 30',
		summary:
			'The first Sportsman cabin: a 24 x 30 log cabin with a loft, a covered porch and a walkout lower level, built in New York with our 8" double round logs. Jeff drew the plan for this owner, and it has become one of our most asked-about plans.',
		story: [
			'This is the cabin that got the name The Sportsman. In 2016 Jeff Glaza, the owner of Classic Log Homes, drew the plans with the owner: a 24 x 30 cabin with a loft, over a walkout lower level, with a covered porch along the front. The log package was sold through our eBay listing.',
			'The walls are our 8" double round logs, round inside and out and double peeled, with natural log tails at the corners. The rest of the package was the timber work that makes the cabin: ridge logs, a log post with a flared bottom to carry the ridge in the loft, 8 x 8 rough-sawn loft joists, 12 x 12 porch beams on round log posts, 4 x 10 rough-sawn porch rafters, matching log siding for the gables, and 3" thick slab stairs.',
			'The logs left Wisconsin Rapids by truck in the spring of 2017, and the walls were going up by June. By the fall of 2018 the cabin was finished, with the porch looking out over the farm fields.',
			'A note on the roof. The plans call for wide roof overhangs, and the builder on this job cut them back shorter than drawn. We would build them as drawn: big overhangs keep the rain and sun off the logs, and that means less upkeep.',
			'Jeff drew this plan, and it has turned into one of our most popular. A lot of people ask about this size and layout. It works as a hunting cabin, a weekend place or a small home, and the package can be made with double round logs, D-logs or square logs.',
			'The owner has since screened in the porch. That is the first photo: the cabin today, stained, with the screen room looking out over the hill.',
			'The photos start with the finished cabin outside, then go back to the build.',
		],
		floorPlan: { slug: 'sportsman-log-cabin', title: 'Sportsman Log Cabin' },
		photos: [
			sanityPhoto('3a1387dcc8eae9d997f4a10e8253fd31d89d6494-2048x1536', "The cabin today, with the porch screened in", "Stained double round log cabin on a hillside with a screened-in porch across the front"),
			photo('sportsman', 1, 800, 600, "The finished cabin and its covered porch", "Double round log cabin with a covered porch on a hillside"),
			photo('sportsman', 2, 640, 480, "The gable end and entry stairs", "Gable end of a double round log cabin with stairs up to the porch and farm fields behind"),
			photo('sportsman', 3, 800, 600, "The walkout side, with the valley beyond", "Log cabin gable end over a walkout lower level with a garage door, looking out over a valley"),
			photo('sportsman', 4, 640, 480, "Log corners and the fire pit", "Back corner of a double round log cabin with natural log tails, and log benches around a fire pit"),
			photo('sportsman', 5, 800, 600, "On the covered porch", "Covered porch of a log cabin with a picnic table and a tongue and groove ceiling"),
			photo('sportsman', 11, 1800, 1350, "The build: first logs on the foundation", "First courses of log walls on a walkout foundation, seen from down the hill"),
			photo('sportsman', 12, 1800, 1350, "The build: double round walls going up", "Double round log walls going up on a foundation with openings left for windows"),
		],
	},
	{
		slug: 'iron-river-diy-log-cabin-wisconsin',
		title: 'The Iron River cabin',
		location: 'Iron River, Wisconsin',
		product: 'DIY log cabin, 8" D-logs, Airbnb rental cabin',
		summary:
			'A small do-it-yourself (DIY) log cabin in the woods near Iron River, Wisconsin, built by the owner in 2013 from our 8" D-log package and rented out as an Airbnb cabin.',
		story: [
			'The owner came to our showroom while he was planning his cabin. He liked the logs, and he liked having someone to answer his questions. He built this small cabin near Iron River, Wisconsin himself in 2013.',
			'We supplied the package: 8" stack by 7 1/2" natural hand-peeled, double-peeled D-logs, a 12" ridge log, 1x8 tongue and groove for the ceiling and soffits, and 1x10 shiplap for the floors. While he was building, he and Jeff kept in touch by phone and sent pictures back and forth, so every question got an answer and the job kept moving until it was done. That is how we work with every do-it-yourself builder.',
			'It has a bedroom, bath and kitchen on the main floor and a sleeping loft up the stairs. The family used it as their own getaway and rented it out on Airbnb between visits, and they did an amazing job on it. It has since been sold to new owners.',
			'If you are thinking about building a small log cabin of your own to rent out on Airbnb, this one is a good place to get ideas. The photos start with the finished cabin, then go back through the build.',
		],
		photos: [
			photo('ironriver', 1, 1800, 1290, "The finished cabin", "Small DIY D-log cabin with a front deck and flower beds in the woods near Iron River, Wisconsin, rented out as an Airbnb cabin"),
			photo('ironriver', 2, 1800, 1350, "Log corner and front deck", "Corner of a D-log cabin showing the log tails, with a small front deck"),
			photo('ironriver', 3, 1800, 1350, "Side wall", "Stained D-log side wall of a small cabin with two windows"),
			photo('ironriver', 4, 1800, 1350, "Living room", "Living room of a small log cabin with log walls and a front door"),
			photo('ironriver', 5, 1800, 1350, "Stairs to the loft", "Stairs to the loft in a small log cabin living room"),
			photo('ironriver', 6, 1800, 1350, "Kitchen", "Small kitchen with pine cabinets in a log cabin"),
			photo('ironriver', 7, 1350, 1800, "Bedroom", "Bedroom with log walls in a small cabin"),
			photo('ironriver', 8, 1800, 1350, "Sleeping loft", "Sleeping loft under the roof of a small log cabin"),
			photo('ironriver', 9, 1024, 768, "The build: first courses of D-logs", "First courses of D-logs going up on a small cabin in the woods"),
			photo('ironriver', 10, 1024, 768, "The build: walls going up", "D-log walls about half way up on a small cabin"),
			photo('ironriver', 11, 1024, 768, "The build: ridge log and rafters", "Ridge log and first rafters set on a small D-log cabin"),
			photo('ironriver', 12, 1024, 768, "The build: roof on", "Small D-log cabin with the roof sheathed, in the woods"),
		],
	},
	{
		slug: 'log-home-rhinelander-tomahawk-wisconsin',
		title: 'Log Home on a Wooded Hillside',
		location: 'Rhinelander and Tomahawk area, Wisconsin',
		product: 'Complete log package',
		summary:
			'A log home with a walkout lower level, built by Bryan Hoffman of Hoffman Construction and Electric from one of our complete log packages: structural logs, half-log siding and full log tails.',
		story: [
			'This home was built by Bryan Hoffman of Hoffman Construction and Electric from one of our complete log packages. The package had all the logs for the house: the structural logs, half-log siding for the walls, and full log tails at the corners.',
			'Bryan is a log home builder and an electrician, and he\'s the general contractor for the whole house. It helps to have both skills in one person, especially with full logs, where the wiring has to be worked out as the walls go up. He takes pride in the log work and the electrical work both. His brother does the landscaping, big rocks and all.',
			'He has built homes like this one around Rhinelander and Tomahawk, Wisconsin, and some log garages too. One of his homes is on Airbnb, so you can stay in it and see his work for yourself.',
			'We highly recommend Bryan, and he may travel. He\'s always looking for a good lake lot, too. Text or call us and we\'ll put you in touch.',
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
		slug: 'half-logs-replace-rotted-logs-manhattan-illinois',
		title: 'Half Logs to Replace Rotted Logs on a Log Home',
		location: 'Manhattan, Illinois',
		product: 'Extra thick half-log siding, 8" stack, kiln dried, with corner extensions',
		summary:
			'A log home in Manhattan, Illinois that had been neglected before the owner bought it. He replaced the rotted logs himself with our extra thick half-log siding, made to match the logs already on the house.',
		story: [
			'The owner bought this log home after it had been neglected, and some of the logs had rotted. He ordered our extra thick half-log siding to replace the bad ones: 8" stack and 4 1/2" thick, kiln dried, made to match the logs already on the house.',
			'He did the work himself, a section at a time. He has come back for more as he worked his way around the house, from his first order in 2012 to the latest in 2023. Along with the half logs he got half-log corner extensions with double round tails, and log outside corners.',
			'It was his first log home, and Jeff talked him through it along the way.',
			'The photos start with the home as it looks now, then show the repair: a weathered wall, the new half logs fitted in among the old, and a bundle of half logs ready to go on.',
		],
		review: {
			quote: 'I ordered half logs to replace rotten ones for my home since it was neglected before I purchased. The fit and match was perfect.',
			name: 'Pfizenmaier',
			url: GOOGLE_REVIEW('ChZDSUhNMG9nS0VJQ0FnSUNycDhmMEZBEAE'),
		},
		photos: [
			sanityPhoto('63b29d0a97da8cbda62b34a62ef86859682f535e-2048x1158', "The home from the front", "Large stained log home with dormers and a covered front porch, seen across the lawn"),
			sanityPhoto('7e6342fa6d81c5a3aa7b2d36e9133ef22c6f8334-2048x1158', "The side with the stone chimney", "Stained log home with arched windows and a tall stone chimney"),
			sanityPhoto('702a86a1e8fce60b58cbf1218a6aaaf1c88b4c92-2048x1158', "Log wall over a stone base", "Stained log wall with two windows over a fieldstone base"),
			sanityPhoto('3404e7d3d713ebb05f1682190e6eca772e9c1f81-2048x1158', "Stained logs around a bay window", "Close view of stained log walls around a bay window"),
			sanityPhoto('7410790b48f9ea995bee41aed1e3706530711cf6-2048x1158', "The repair: a weathered gable wall", "Weathered gray gable wall of a log home before staining"),
			sanityPhoto('ee537e1917d4571d2eedba99871a0e122177f418-2048x1158', "The repair: new half logs fitted in among the old", "Gable wall of a log home with new light-colored half logs fitted in among the weathered ones"),
			sanityPhoto('f460fedaf1b8b4f1a343b275941ea45a6cef36fa-2048x1158', "The repair: new logs beside the arched window", "New light-colored logs on a log home beside an arched window, with a ladder against the wall"),
			sanityPhoto('3923a7eb92efb786a84b09499c39cb736388f0ee-1542x2048', "Half logs ready to go on", "Bundle of new peeled half logs stacked on a porch"),
			sanityPhoto('808371290027272b398e662396c7aac65a2c5ad5-2048x1158', "From across the yard", "Log home with a stone chimney seen from across the yard under a dark sky"),
		],
	},
	{
		slug: 'on-site-help-diy-log-home-birnamwood-wisconsin',
		title: 'On-Site Help to Start a DIY Log Home',
		location: 'Birnamwood, Wisconsin',
		product: 'On-site log building help and equipment',
		summary:
			'A do-it-yourself (DIY) log home near Birnamwood, Wisconsin. The owner bought his logs elsewhere, had never built a log home before, and wanted to start it right, so Jeff came out with his equipment and worked alongside him until he could take over.',
		story: [
			'This owner was building his own log home. He had never built one before, and he wanted to make sure he started it right. He had bought his log package from another company, so he called Jeff Glaza, the owner of Classic Log Homes, for some guidance.',
			'Jeff set his own work aside, loaded up his equipment and went. He came a few days a week for a few weeks in the fall of 2025, staying over in his truck some nights, and worked alongside the owner: setting the first logs, cutting and fitting, and showing him how each step goes. When the owner was ready to take over, Jeff left the forklift with him on rent so he could finish.',
			'We sell logs, but this job was only our time and our know-how. Helping people build their own log home is what Jeff likes best. If you are building your own and want help getting it off the ground, with our logs or someone else\'s, ask.',
			'One thing Jeff took home from this job: the Log Boss screws that came with this package pulled the logs down even better than he expected. They are the heavy-duty log screws we recommend.',
		],
		review: {
			quote: 'Jeff was helpful in getting me started on my DIY log home. He came a few days a week for a few weeks until I could take over.',
			name: 'Wellhoefer',
			url: GOOGLE_REVIEW('Ci9DQUlRQUNvZENodHljRjlvT21wRVNXZ3RRakZaTVdwQlVETXhkazlLVUZoaVZtYxAB'),
		},
		photos: [
			sanityPhoto('57afdf5b74d548e37ee51a1ae7761ceb854f1265-2048x1153', "Log walls up and the roof framed", "Log home under construction with the log walls up, the roof framed and a framed garage beside it"),
			sanityPhoto('dc3da61f93a23d7f028e4619e1de9218ff328802-2048x1153', "Setting a log with the telehandler", "Telehandler holding a log on straps while it is fitted at the corner of a log wall"),
			sanityPhoto('15d845f73d37c9e42b91e03d8297243ecca8cad9-1153x2048', "Fitting a log at the top of the wall", "Man working on top of a log wall with a ladder against it, under a blue sky"),
			sanityPhoto('6e0be7e56eb2788e161d12ee1f270ebe4cf3d313-1153x2048', "Roof trusses going up", "Roof trusses going up on a log home, seen from the yard"),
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
		slug: 'hand-hewn-log-siding-addition-devils-lake-north-dakota',
		title: 'Hand-Hewn Log Siding to Match an Existing Home',
		location: 'Devils Lake, North Dakota',
		product: '2" x 8" hand-hewn tongue and groove log siding, kiln dried white pine',
		summary:
			'An addition at Devils Lake, North Dakota needed log siding to match the hand-hewn siding already on the home, and the mill that made the original had gone out of business. Our 2" x 8" hand-hewn tongue and groove log siding was the match.',
		story: [
			'This home at Devils Lake, North Dakota already had hand-hewn log siding, and it was getting an addition. The design-build contractor on the job, from Fargo, tracked down the mill the old siding came from and found it had gone out of business. Milled siding would not do. It had to be hand-hewn.',
			'He found Classic Log Homes online and texted Jeff a photo of the wall. Our 2" x 8" hand-hewn tongue and groove log siding has the same 6 3/4" coverage as the siding on the house, and he said our hewn face was the closest he had found. Jeff sent a sample so the owners could see it before they ordered.',
			'It took two orders in 2023, about 8,500 lineal feet in all, in kiln dried white pine in 12 and 16 foot lengths.',
			'The siding measures 1 1/2" x 6 3/4". The hand-hewn face gives it the look of a hewn log wall, and it goes up like any tongue and groove siding. If you have hewn siding to match, send us a photo.',
		],
		review: {
			quote: 'The siding was milled well, was uniform, and installed well.',
			name: 'rddf DesignBuild',
			url: GOOGLE_REVIEW('ChdDSUhNMG9nS0VJQ0FnSURYX2JYbzZRRRAB'),
		},
		photos: [
			sanityPhoto('8d276631bc01535f0be42806c0a29ecff54a77a4-2048x1536', "The front of the home", "Two-story home with hand-hewn log siding, stone chimneys and a timber entry, seen from the drive"),
			sanityPhoto('fc61f639e368740b43692900793486af189b9bb3-2048x1536', "Front entry and stone chimney", "Front corner of a home with log siding, a covered timber entry and a stone chimney"),
			sanityPhoto('f6691a6c170441e1622b42be80c94e45fd04aa53-2048x1536', "The gable end", "Gable end of a home with log siding and a stone chimney"),
			sanityPhoto('bc371a1ade392e40e3cd7dc1fee3864709fea110-2048x1536', "The side entry", "Side of a home with log siding, a stone chimney and a side entry"),
			sanityPhoto('2b6dc464575132d82080b6282089ff49494dd317-2048x1536', "The attached garage", "Attached three-stall garage with log siding and a stone chimney at the house"),
			sanityPhoto('a2d15d6680b3421d515dadc32b5a657687b6742d-2048x1536', "From the field", "Home with log siding seen from the field behind it"),
			sanityPhoto('97f0d7d4979d08eeafa0981d85874aa390a79ae0-2048x1536', "The back of the home", "Back of a home with log siding on the house and garage"),
			sanityPhoto('50a4c8f1bff8b3128c9e25aa84c5c23f357902ec-2048x1536', "The garage end", "Garage end of a home with log siding and a concrete apron"),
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
			'Lake Tower Lodge is a vacation rental and corporate retreat on Lake Arrowhead in the town of Rome, Wisconsin, about 20 minutes south of our shop. It\'s over 4,000 square feet and a 5-star Guest Favorite on Airbnb. The owners, a husband and wife who work in design and construction, designed it and built it themselves. They ordered their siding and timbers from us in June 2020, and the lodge opened in 2024.',
			'It was one order, all kiln dried: 3,250 feet of 2x8 tongue and groove hand-hewn log siding for the outside walls and the log walls inside, 2,550 feet of 1x12 wavy edge siding for the tower, the accent walls, and the board and batten, rough-sawn 2x8 and 2x4 for the corners, bands, trim, and fascia, and 4x8 timbers for the rafter tails.',
			'The board and batten is the wavy edge siding too. The owner cut the live edge off each board and stood that strip on edge as the batten. It shows what you can do when you mix products instead of picking only one.',
		],
		// A link to the job's photo sheet (PDF).
		sheet: {
			text: 'More photos and details:',
			label: 'the Lake Tower Lodge sheet (PDF)',
			url: '/lake-tower-lodge-story.pdf',
		},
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
			'A lake cottage that went from plain lap siding to our hand-hewn 2x8 shiplap log siding and trim, with a covered porch on peeled log posts.',
		story: [
			'This lake cottage had plain lap siding. In the summer of 2008 the owner ordered about 1,825 feet of our hand-hewn 2x8 shiplap log siding, enough for just over 1,000 square feet of wall. The order also had hand-peeled corner logs, notched to fit the siding, and hand-peeled 2x4 trim for the windows and doors.',
			'The covered porch is ours too: a double round log beam on peeled log posts.',
			'It\'s an older job, and it shows what log siding can do for a cottage or cabin you already have.',
		],
		photos: [
			photo('montello', 5, 1600, 1120, 'The covered porch, on peeled log posts', 'Lake cottage with hand-hewn log siding and a covered porch on peeled log posts'),
			photo('montello', 2, 512, 384, 'Before: the lake side', 'The same lake cottage in plain lap siding before the log siding'),
			photo('montello', 1, 512, 384, 'After: the lake side', 'Lake cottage window wall covered in log siding'),
			photo('montello', 4, 512, 384, 'Before: the cottage in lap siding', 'Lake cottage in plain lap siding before the log siding went on'),
			photo('montello', 3, 512, 384, 'After: the door corner', 'Corner of a lake cottage with log siding and a trimmed door'),
			photo('montello', 6, 1600, 1120, 'The whole cottage', 'Lake cottage with hand-hewn log siding on all sides, seen across the lawn'),
			photo('montello', 7, 1600, 1120, 'A peeled corner log, notched to fit the siding', 'Hand-peeled corner log where two walls of hand-hewn log siding meet'),
			photo('montello', 8, 1600, 1120, 'The log beam over the porch', 'Double round log beam on peeled log posts under a tongue and groove porch ceiling'),
		],
	},
	{
		slug: 'smooth-log-siding-home-union-city-pennsylvania',
		title: 'Smooth Log Siding on a Home',
		location: 'Union City, Pennsylvania',
		product: 'Smooth 2x8 shiplap log siding',
		summary:
			'A two-story home on a hill, sided with our smooth 2x8 shiplap log siding over house wrap.',
		// The line Google shows under the page title.
		seo: {
			description:
				'Smooth 2x8 log siding on a two-story home in Union City, Pennsylvania, from the siding going on to the first snow. Classic Log Homes ships nationwide.',
		},
		story: [
			'This home in Union City, Pennsylvania was sided with our smooth 2x8 shiplap log siding. The owners sent these photos, from the siding going on through the first winter.',
		],
		photos: [
			photo('pa', 3, 640, 480, 'Riders in the snow', 'Two riders on horses in the snow in front of a log sided home'),
			photo('pa', 8, 640, 480, 'Side and deck', 'Side of a log sided home with the deck'),
			photo('pa', 1, 640, 480, 'In the fall, from the front', 'Two-story home with log siding and a wraparound deck in the fall'),
			photo('pa', 4, 640, 480, 'In the winter', 'Log sided home with a covered entry in the snow'),
			photo('pa', 2, 640, 480, 'Deck side', 'Deck side of a home with log siding'),
			photo('pa', 5, 640, 480, 'Front entry', 'Front entry and stairs of a log sided home'),
			photo('pa', 7, 640, 480, 'Gable end', 'Gable end of a home covered in log siding'),
			photo('pa', 6, 640, 480, 'Siding going on over house wrap', 'Crew putting log siding on a home over house wrap'),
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
