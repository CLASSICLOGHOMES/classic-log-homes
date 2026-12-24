// utils/calculator/figurePackage.js
//
// The arithmetic behind the package calculator. No screen code in here, so
// the numbers can be checked on their own.
//
// The method is the one the old site's calculator used:
//   courses        = wall height / stack height (an extra course when more
//                    than 4" is left over)
//   wall logs      = distance around the building x courses. Windows and
//                    doors are NOT taken out; that footage is the cushion
//                    for waste and cut-offs.
//   gable ends     = the triangle from the peak down to the wall, at the
//                    roof pitch picked, for as many gable ends as asked,
//                    plus 15% for cuts
//   loft           = two thirds of the main floor
//   roof           = the pitch picked, with 4 ft overhangs all the way around
// Screws and foam tape follow Jeff's take-off standards.

import {
	LOG_STYLES,
	GABLE_SIDING,
	CORNER_PRICES,
	SIDING_CORNERS,
	ROOF_PITCHES,
	DEFAULT_PITCH,
	ROUND_LOGS,
	LONG_LOGS,
	LONG_LOG_12,
	SLABS,
	STAIRS,
	CEILING_BOARDS,
	LOFT_BEAM,
	LOFT_FLOOR_SQFT,
	FOAM_TAPE,
	SCREWS,
} from '@/data/calculator/prices';

const money = (n) => Math.round(n * 100) / 100;

export const DEFAULT_INPUT = {
	width: 26,
	length: 34,
	height: 9,
	pitch: DEFAULT_PITCH, // roof pitch, rise per 12
	corners: 4,
	insideCorners: 0, // log siding only
	extraWalls: 0,
	extraWallLog: 'same', // 'same' or a square log size id
	style: 'd-log',
	size: 'd-8-9.5',
	peel: 'double',
	kiln: false,
	gable: 'none', // none | siding | full
	gableCount: 2, // how many gable ends
	// Logs: none | natural | dovetail.
	// Siding: none | vertical-turned-smooth | vertical-turned-hewn |
	// vertical-7-8 | vertical-9-10 | ext-dr | ext-dr-saddle | ext-natural |
	// ext-natural-saddle.
	cornerStyle: 'none',
	tape: true,
	screws: true,
	screwType: 'standard',
	loftBeam: false,
	loftJoists: 'none', // none | dr | sq-8x8 | sq-8x10
	loftFloor: false,
	stairs: false,
	ridge: false,
	roofLogs: 'none', // none | rafters | purlins (one or the other)
	crossTies: 0,
	crossTieSize: '',
	ceiling: 'none', // none | a CEILING_BOARDS id
	posts: 0,
};

// Cross ties run the width of the building. Up to 24 ft they come off the
// regular round log table; 26 to 32 ft off the long log table.
export function crossTieChoices(width) {
	const w = Number(width) || 0;
	if (w <= 24) {
		return [8, 10, 12].map((d) => ({ id: String(d), label: `${d}" top`, price: ROUND_LOGS[d].price }));
	}
	if (w <= 32) return LONG_LOGS.map((l) => ({ id: l.id, label: l.label, price: l.price }));
	return [];
}

export function findLog(styleId, sizeId) {
	const style = LOG_STYLES.find((s) => s.id === styleId) || LOG_STYLES[0];
	const size =
		style.sizes.find((s) => s.id === sizeId) ||
		style.sizes.find((s) => s.id === style.defaultSize) ||
		style.sizes[0];
	return { style, size };
}

// A size that comes single or double peeled has both prices on it.
export const hasPeel = (size) => size.single !== undefined;

// Which gable choices a log allows. Half-log siding is not made for square
// logs or for the 14" double round. With log siding on the walls, "full"
// means the same siding carried up the gable ends.
export function gableChoices(styleId, sizeId) {
	const { style, size } = findLog(styleId, sizeId);
	if (style.siding) return ['none', 'full'];
	const choices = ['none'];
	if (style.peels && GABLE_SIDING[size.stack]) choices.push('siding');
	choices.push('full');
	return choices;
}

// Natural tails are for D-logs and double round logs up to a 12" stack.
// Log siding gets vertical log corners, or half-log corner extensions on the
// half-log sidings that have them.
export function cornerChoices(styleId, sizeId) {
	const { style, size } = findLog(styleId, sizeId);
	if (style.siding) {
		const choices = ['none', 'vertical-turned-smooth', 'vertical-turned-hewn', 'vertical-7-8', 'vertical-9-10'];
		if (hasPeel(size) && SIDING_CORNERS.extensions[size.stack]) {
			choices.push('ext-dr', 'ext-dr-saddle', 'ext-natural', 'ext-natural-saddle');
		}
		return choices;
	}
	const choices = ['none'];
	if (style.peels && CORNER_PRICES.natural[size.stack]) choices.push('natural');
	if (CORNER_PRICES.dovetail[size.stack]) choices.push('dovetail');
	return choices;
}

const num = (v, low, high, fallback) => {
	const n = Number(v);
	if (!Number.isFinite(n)) return fallback;
	return Math.min(high, Math.max(low, n));
};

export function figurePackage(raw = {}) {
	const input = { ...DEFAULT_INPUT, ...raw };
	const width = num(input.width, 8, 80, DEFAULT_INPUT.width);
	const length = num(input.length, 8, 200, DEFAULT_INPUT.length);
	const height = num(input.height, 7, 20, DEFAULT_INPUT.height);
	const corners = Math.round(num(input.corners, 4, 20, 4));
	const insideCorners = Math.round(num(input.insideCorners, 0, 40, 0));
	const gableCount = Math.round(num(input.gableCount, 1, 8, 2));
	const pitch = ROOF_PITCHES.includes(Number(input.pitch)) ? Number(input.pitch) : DEFAULT_PITCH;
	const extraWalls = num(input.extraWalls, 0, 500, 0);
	const posts = Math.round(num(input.posts, 0, 40, 0));
	const crossTies = Math.round(num(input.crossTies, 0, 12, 0));

	const { style, size } = findLog(input.style, input.size);
	const isSiding = Boolean(style.siding);
	const peels = hasPeel(size);
	const peel = peels ? (input.peel === 'single' ? 'single' : 'double') : null;
	const kiln = Boolean(input.kiln);
	const stack = size.stack;

	const basePrice = peels ? size[peel] : size.price;
	const logPrice = money(basePrice + (kiln ? size.kiln : 0));
	const peelWords = peel === 'single' ? 'single peeled' : peel === 'double' ? 'double peeled' : 'rough-sawn';
	const dryWords = kiln ? 'kiln dried' : 'air dried';
	// The 2x8 tongue and groove siding is milled, not peeled, and always kiln dried.
	const logWords = size.kilnDried
		? `${style.name}, ${size.label}, kiln dried`
		: `${style.name}, ${size.label}, ${peelWords}, ${dryWords}`;

	// Courses and the wall height they really make. Siding has to cover the
	// whole wall, so any part of a course counts as one.
	let courses = Math.floor((height * 12) / stack);
	if (isSiding ? height * 12 - courses * stack > 0.01 : height * 12 - courses * stack > 4) courses += 1;
	const wallInches = Math.round(courses * stack);
	const actualHeight = `${Math.floor(wallInches / 12)}' ${wallInches % 12}"`;

	const perimeter = 2 * width + 2 * length;
	const mainSqFt = width * length;
	const loftSqFt = Math.round((mainSqFt * 2) / 3);

	// The roof, at the pitch picked, with a 4 ft overhang on every side. A
	// rafter runs from the ridge to 4 ft past the wall, rounded up to an even
	// length.
	const rise = ((width / 2) * pitch) / 12;
	const slope = Math.hypot(width / 2, rise);
	const pitchWords = `${pitch}/12`;
	const gableWords = `${gableCount} gable ${gableCount === 1 ? 'end' : 'ends'}`;
	const gableHow = `Figured for a ${pitchWords} roof: the triangle from the peak down to the wall, plus 15% for cuts.`;
	const rafterFeet = Math.ceil((slope + 4) / 2) * 2;
	const roofSqFt = (length + 8) * rafterFeet * 2;

	const basic = [];
	const options = [];

	// Outside walls.
	const wallFeet = perimeter * courses;
	basic.push({
		key: 'walls',
		label: isSiding ? 'Log siding for the walls' : 'Outside walls',
		detail: logWords,
		qty: wallFeet,
		unit: 'ln ft',
		price: logPrice,
		total: money(wallFeet * logPrice),
	});

	// Additional log walls: more outside wall on a cut-up shape, or a log
	// wall inside. Same log as the outside walls, or a square log.
	let extraFeet = 0;
	if (extraWalls > 0) {
		const square = LOG_STYLES.find((st) => st.id === 'square');
		const other = square.sizes.find((sz) => sz.id === input.extraWallLog);
		const xStack = other ? other.stack : stack;
		let xCourses = Math.floor((height * 12) / xStack);
		if (isSiding && !other ? height * 12 - xCourses * xStack > 0.01 : height * 12 - xCourses * xStack > 4) xCourses += 1;
		const xPrice = other ? money(other.price + (kiln ? other.kiln : 0)) : logPrice;
		const xWords = other ? `Square Log, ${other.label}, rough-sawn, ${dryWords}` : logWords;
		extraFeet = extraWalls * xCourses;
		basic.push({
			key: 'extra',
			label: isSiding && !other ? 'Additional walls of log siding' : 'Additional log walls',
			detail: `${extraWalls} ft of wall, ${xCourses} courses. ${xWords}`,
			qty: extraFeet,
			unit: 'ln ft',
			price: xPrice,
			total: money(extraFeet * xPrice),
		});
	}

	// Gable ends.
	const gable = gableChoices(style.id, size.id).includes(input.gable) ? input.gable : 'none';
	let gableFeet = 0;
	if (gable !== 'none') {
		// A gable end is the triangle from the peak down to the wall: half the
		// building's width for every course up to the peak. Times how many
		// gable ends, plus 15% for cuts, rounded up.
		gableFeet = Math.ceil(Math.round((rise * 12) / stack) * (width / 2) * gableCount * 1.15);
		if (gable === 'full') {
			basic.push({
				key: 'gable',
				label: isSiding ? `${gableWords}, log siding` : `${gableWords}, full log`,
				detail: `${logWords}. ${gableHow}`,
				qty: gableFeet,
				unit: 'ln ft',
				price: logPrice,
				total: money(gableFeet * logPrice),
			});
		} else {
			const siding = GABLE_SIDING[stack];
			const sidingPrice = money(siding[peel] + (kiln ? siding.kiln : 0));
			basic.push({
				key: 'gable',
				label: `${gableWords}, half-log siding`,
				detail: `Thick natural half-log siding to match the walls, ${stack}" stack, ${siding.thickness} thick, ${peelWords}, ${dryWords}. ${gableHow}`,
				qty: gableFeet,
				unit: 'ln ft',
				price: sidingPrice,
				total: money(gableFeet * sidingPrice),
			});
		}
	}

	// Corner work.
	const cornerStyle = cornerChoices(style.id, size.id).includes(input.cornerStyle)
		? input.cornerStyle
		: 'none';
	if (cornerStyle === 'natural') {
		const count = courses * corners;
		const each = CORNER_PRICES.natural[stack];
		basic.push({
			key: 'corners',
			label: 'Natural tails at the corners',
			detail: `Log ends left fully round. One per course at each of ${corners} corners. Fitting is done on the job site.`,
			qty: count,
			unit: 'tails',
			price: each,
			total: money(count * each),
		});
	} else if (cornerStyle === 'dovetail') {
		const count = courses * corners * 2;
		const each = CORNER_PRICES.dovetail[stack];
		basic.push({
			key: 'corners',
			label: 'Dovetail corners, pre-cut',
			detail: `Two cuts per course at each of ${corners} corners.`,
			qty: count,
			unit: 'cuts',
			price: each,
			total: money(count * each),
		});
	} else if (cornerStyle.startsWith('vertical-')) {
		// One log standing at each outside corner, as tall as the wall, in an
		// even length.
		const corner = SIDING_CORNERS.vertical[cornerStyle.slice(9)];
		const each = Math.ceil(height / 2) * 2;
		const feet = corners * each;
		const price = money(corner.price + (kiln ? corner.kiln : 0));
		basic.push({
			key: 'corners',
			label: cornerStyle.startsWith('vertical-turned') ? 'Turned log outside corners' : 'Natural log outside corners',
			detail: `${corner.words}${kiln ? ', kiln dried' : ''}, standing at each outside corner and notched to match the siding. ${corners} corners, ${each} ft each.`,
			qty: feet,
			unit: 'ln ft',
			price,
			total: money(feet * price),
		});
	} else if (cornerStyle.startsWith('ext-')) {
		// Butt and pass takes one extension per course at each corner. Saddle
		// notch takes two: both walls carry a tail, and the first piece of
		// siding on one wall is ripped in half so the courses stagger.
		const kind = cornerStyle.startsWith('ext-dr') ? 'dr' : 'natural';
		const saddle = cornerStyle.endsWith('-saddle');
		const count = courses * corners * (saddle ? 2 : 1);
		const each = SIDING_CORNERS.extensions[stack][kind];
		basic.push({
			key: 'corners',
			label: `Half-log corner extensions, ${saddle ? 'saddle notch' : 'butt and pass'}`,
			detail: `${stack}" ${kind === 'dr' ? 'double round' : 'natural tail, full round ends'}, with 16" tails outside the wall. ${saddle ? 'Two per course' : 'One per course'} at each of ${corners} corners${saddle ? '; the first piece of siding on one wall is ripped in half so the courses stagger' : ''}. They come attached to the half-log siding. Expect some cutting and scribing on site to match the siding to them.`,
			qty: count,
			unit: 'extensions',
			price: each,
			total: money(count * each),
		});
	}

	// Inside corners for log siding: a 4x4 hand-hewn piece standing in each.
	if (isSiding && insideCorners > 0) {
		const each = Math.ceil(height / 2) * 2;
		const feet = insideCorners * each;
		basic.push({
			key: 'inside-corners',
			label: 'Inside corners',
			detail: `4" x 4" hand-hewn inside corner, kiln dried. ${insideCorners} inside ${insideCorners === 1 ? 'corner' : 'corners'}, ${each} ft each.`,
			qty: feet,
			unit: 'ln ft',
			price: SIDING_CORNERS.insidePerFoot,
			total: money(feet * SIDING_CORNERS.insidePerFoot),
		});
	}

	const allLogFeet = wallFeet + extraFeet + gableFeet;

	// What is full log and what is half-log siding. The 2x8 tongue and groove
	// siding is neither: it takes no foam tape and no log screws.
	const wallKind = !isSiding ? 'full' : peels ? 'half' : 'tg';
	const extraIsSquare = extraWalls > 0 && LOG_STYLES.find((st) => st.id === 'square').sizes.some((sz) => sz.id === input.extraWallLog);
	const gableKind = gable === 'siding' ? 'half' : wallKind;
	const feetOf = (kind) =>
		(wallKind === kind ? wallFeet : 0) +
		((extraIsSquare ? 'full' : wallKind) === kind ? extraFeet : 0) +
		(gableKind === kind ? gableFeet : 0);
	const fullLogFeet = feetOf('full');
	const sidingFeet = feetOf('half');

	// Foam tape: two strips under every full log, one strip under half-log
	// siding, and 10% more for the butt joints. Sold by the case, rounded up.
	if (input.tape && fullLogFeet + sidingFeet > 0) {
		const tapeFeet = Math.ceil((fullLogFeet * 2 + sidingFeet) * 1.1);
		const cases = Math.max(1, Math.ceil(tapeFeet / FOAM_TAPE.caseFeet));
		const tapeWhere = [
			fullLogFeet ? 'two strips between every course of logs' : '',
			sidingFeet ? 'one strip under the half-log siding' : '',
		]
			.filter(Boolean)
			.join(', ');
		options.push({
			key: 'tape',
			label: 'Foam gasket tape',
			detail: `3/8" x 3/8" PVC foam tape: ${tapeWhere}, and the butt joints (about ${tapeFeet.toLocaleString()} ft). Sold by the ${FOAM_TAPE.caseFeet.toLocaleString()} ft case.`,
			qty: cases,
			unit: cases === 1 ? 'case' : 'cases',
			price: FOAM_TAPE.casePrice,
			total: money(cases * FOAM_TAPE.casePrice),
		});
	}

	// Log screws: about 4" longer than the log, one for every 2 feet of log,
	// plus a box of 8" for the log ends and a box of 6" for the window and
	// door bucks. When there are big timbers (ridge, joists, beams, rafters,
	// purlins, cross ties) a box of 16" goes along for those.
	const roofLogs = ['rafters', 'purlins'].includes(input.roofLogs) ? input.roofLogs : 'none';
	const tieChoices = crossTieChoices(width);
	const joistKind = ['dr', 'sq-8x8', 'sq-8x10'].includes(input.loftJoists) ? input.loftJoists : 'none';
	const bigTimbers =
		input.loftBeam || joistKind !== 'none' || input.ridge || roofLogs !== 'none' || (crossTies > 0 && tieChoices.length > 0);
	if (input.screws) {
		const kind = SCREWS[input.screwType] || SCREWS.standard;
		// Log siding on a framed wall takes siding fasteners, not log screws,
		// so only the box for the big timbers applies there.
		const screwLength = Math.min(16, Math.ceil(stack / 2) * 2 + 4);
		const perBox = kind.perBox(screwLength);
		const needed = Math.ceil(allLogFeet / 2);
		const boxes = Math.max(1, Math.round(needed / perBox));
		if (!isSiding) options.push({
			key: 'screws-main',
			label: `${screwLength}" log screws`,
			detail: `${kind.name}, ${perBox} per box. One for every 2 feet of log (about ${needed.toLocaleString()}).`,
			qty: boxes,
			unit: boxes === 1 ? 'box' : 'boxes',
			price: kind.box[screwLength],
			total: money(boxes * kind.box[screwLength]),
		});
		if (!isSiding) options.push({
			key: 'screws-8',
			label: '8" log screws',
			detail: 'One box, for toe-screwing the log ends.',
			qty: 1,
			unit: 'box',
			price: kind.box[8],
			total: kind.box[8],
		});
		if (!isSiding) options.push({
			key: 'screws-6',
			label: '6" log screws',
			detail: 'One box, for the window and door bucks.',
			qty: 1,
			unit: 'box',
			price: kind.box[6],
			total: kind.box[6],
		});
		if (bigTimbers) {
			options.push({
				key: 'screws-16',
				label: '16" log screws',
				detail: `One box of ${kind.perBox(16)}, for the ridge, joists, beams and other big timbers.`,
				qty: 1,
				unit: 'box',
				price: kind.box[16],
				total: kind.box[16],
			});
		}
	}

	// Loft pieces.
	if (input.loftBeam) {
		const feet = Math.ceil((length * 2) / 3);
		const price = money(LOFT_BEAM.price + (kiln ? LOFT_BEAM.kiln : 0));
		options.push({
			key: 'loft-beam',
			label: 'Log beam to carry the loft',
			detail: '10" stack double round log, flat top and bottom, double peeled. It can carry log floor joists or a framed floor.',
			qty: feet,
			unit: 'ln ft',
			price,
			total: money(feet * price),
		});
	}
	// Loft floor joists, flat top and bottom so they sit on the beam and the
	// wall without scribing: double round to match the wall logs, or square.
	if (joistKind !== 'none') {
		const count = Math.ceil((length * 2) / 3 / 4) + 1;
		const feet = count * (width + 2);
		const square = LOG_STYLES.find((st) => st.id === 'square');
		const round = LOG_STYLES.find((st) => st.id === 'double-round');
		let joist;
		if (joistKind === 'dr') {
			const exact = !isSiding && round.sizes.find((sz) => sz.stack === stack);
			const match = exact || round.sizes[1];
			joist = {
				price: match.double + (kiln ? match.kiln : 0),
				words: `Double round logs, flat top and bottom, ${match.stack}" stack${exact ? ' to match the wall logs' : ''}, double peeled`,
			};
		} else if (joistKind === 'sq-8x10') {
			const sq = square.sizes.find((sz) => sz.id === 'sq-10-8');
			joist = { price: sq.price + (kiln ? sq.kiln : 0), words: 'Square 8" x 10" timbers, set with the 10" side up for longer spans' };
		} else {
			const sq = square.sizes.find((sz) => sz.id === 'sq-8-8');
			joist = { price: sq.price + (kiln ? sq.kiln : 0), words: 'Square 8" x 8" timbers' };
		}
		const price = money(joist.price);
		options.push({
			key: 'loft-joists',
			label: 'Loft floor joists',
			detail: `${joist.words}. ${count} joists, about one every 4 feet, over two thirds of the main floor.`,
			qty: feet,
			unit: 'ln ft',
			price,
			total: money(feet * price),
		});
	}
	if (input.loftFloor) {
		const sqft = Math.ceil(loftSqFt * 1.1);
		options.push({
			key: 'loft-floor',
			label: 'Loft floor, 2" x 8" tongue and groove',
			detail: 'Kiln dried white pine. The loft is figured at two thirds of the main floor, plus 10%.',
			qty: sqft,
			unit: 'sq ft',
			price: LOFT_FLOOR_SQFT,
			total: money(sqft * LOFT_FLOOR_SQFT),
		});
	}
	// Slab stairs: an allowance only. Every set is custom.
	if (input.stairs) {
		const rise = height + 1;
		const steps = Math.ceil((rise * 12) / 8);
		const run = (steps * 10) / 12;
		const stringerFeet = Math.ceil(Math.hypot(rise, run) / 2) * 2;
		const treadSlabs = Math.ceil(steps / 2);
		const riserFeet = steps * STAIRS.treadFeet;
		const total = money(
			treadSlabs * SLABS[8] +
				2 * stringerFeet * STAIRS.stringerPerFoot +
				(treadSlabs + 2) * SLABS.planing +
				riserFeet * STAIRS.riserPerFoot,
		);
		options.push({
			key: 'stairs',
			label: 'Slab stairs to the loft (estimated allowance)',
			detail: `3" thick kiln dried white pine slabs, planed: ${treadSlabs} for about ${steps} treads, and 2 full-length stringers of about ${stringerFeet} ft. Rough-sawn 2x8 risers behind the treads. Every set of stairs is custom, so this is an estimated cost to use as an allowance until the plan is set.`,
			qty: 1,
			unit: 'set',
			price: total,
			total,
		});
	}

	if (input.ridge) {
		// A 14" top, in two pieces spliced over a post (more pieces on a long
		// building), which keeps each log 24 ft or under.
		const feet = length + 8;
		const pieces = Math.max(2, Math.ceil(feet / 24));
		const price = money(ROUND_LOGS[14].price + (kiln ? ROUND_LOGS[14].kiln : 0));
		options.push({
			key: 'ridge',
			label: 'Log ridge beam',
			detail: `14" top, double peeled, flat top and bottom, with a 4 ft overhang on each end. In ${pieces} pieces, spliced over a post, with the big ends out at the overhangs.`,
			qty: feet,
			unit: 'ln ft',
			price,
			total: money(feet * price),
		});
	}
	// Log rafters or log purlins: one or the other.
	if (roofLogs === 'rafters') {
		const count = (Math.ceil(length / 4) + 1) * 2;
		const feet = count * rafterFeet;
		const short = rafterFeet <= 24;
		const price = money(short ? ROUND_LOGS[12].price + (kiln ? ROUND_LOGS[12].kiln : 0) : LONG_LOG_12);
		options.push({
			key: 'rafters',
			label: 'Log rafters',
			detail: `Round logs with one flat side, 12" top. ${count} rafters, ${rafterFeet} ft each, one every 4 feet, from the ridge down to the eaves with a 4 ft overhang. Log blocking is scribed in between each one on site by the builder.${rafterFeet > 32 ? ' Over 32 ft long: call to confirm the price.' : ''}`,
			qty: feet,
			unit: 'ln ft',
			price,
			total: money(feet * price),
		});
	} else if (roofLogs === 'purlins') {
		const run = length + 8;
		const pieces = Math.ceil(run / 32);
		const each = Math.ceil(run / pieces / 2) * 2;
		const count = Math.ceil(slope / 8) * 2 * pieces;
		const feet = count * each;
		const short = each <= 24;
		const price = money(short ? ROUND_LOGS[12].price + (kiln ? ROUND_LOGS[12].kiln : 0) : LONG_LOG_12);
		options.push({
			key: 'purlins',
			label: 'Log purlins',
			detail: `Round logs with one flat side, 12" top. ${count} purlins, ${each} ft each, about one every 8 feet up the roof, with a 4 ft overhang at each end. They are carried on log trusses or log posts inside, with log blocking scribed in between them at the gable ends on site by the builder.`,
			qty: feet,
			unit: 'ln ft',
			price,
			total: money(feet * price),
		});
	}

	// Cross ties, the width of the building.
	if (crossTies > 0 && tieChoices.length > 0) {
		const tie = tieChoices.find((t) => t.id === input.crossTieSize) || tieChoices[0];
		const feet = crossTies * width;
		options.push({
			key: 'cross-ties',
			label: 'Log cross ties',
			detail: `${crossTies} at ${width} ft, ${tie.label}, double peeled.`,
			qty: feet,
			unit: 'ln ft',
			price: tie.price,
			total: money(feet * tie.price),
		});
	}

	// Boards for the roof ceiling, out to the ends of the overhangs.
	const board = CEILING_BOARDS.find((b) => b.id === input.ceiling);
	if (board) {
		options.push({
			key: 'ceiling',
			label: 'Roof ceiling boards',
			detail: `${board.label}, kiln dried white pine. Covers the whole ${pitchWords} roof, with the 4 ft overhangs all the way around.`,
			qty: roofSqFt,
			unit: 'sq ft',
			price: board.sqft,
			total: money(roofSqFt * board.sqft),
		});
	}

	if (posts > 0) {
		const feet = posts * height;
		const price = money(ROUND_LOGS[8].price + (kiln ? ROUND_LOGS[8].kiln : 0));
		options.push({
			key: 'posts',
			label: 'Log posts',
			detail: `${posts} posts, 8" top, ${height} ft each, double peeled.`,
			qty: feet,
			unit: 'ln ft',
			price,
			total: money(feet * price),
		});
	}

	const basicTotal = money(basic.reduce((sum, line) => sum + line.total, 0));
	const optionsTotal = money(options.reduce((sum, line) => sum + line.total, 0));

	return {
		input: { ...input, width, length, height, pitch, corners, insideCorners, gableCount, extraWalls, posts, crossTies, roofLogs, gable, cornerStyle, peel, kiln },
		plan: { courses, actualHeight, perimeter, mainSqFt, loftSqFt, roofSqFt, rafterFeet, wallFeet, logWords, isSiding, pitch },
		basic,
		options,
		basicTotal,
		optionsTotal,
		grandTotal: money(basicTotal + optionsTotal),
	};
}
