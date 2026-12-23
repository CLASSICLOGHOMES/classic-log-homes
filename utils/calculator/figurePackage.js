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
//   gable ends     = figured for a 12/12 roof, both ends, plus 15%
//   loft           = two thirds of the main floor
// Screws and foam tape follow Jeff's take-off standards.

import {
	LOG_STYLES,
	GABLE_SIDING,
	CORNER_PRICES,
	ROUND_LOGS,
	LONG_LOG_12,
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
	corners: 4,
	insideWalls: 0,
	style: 'd-log',
	size: 'd-8-9.5',
	peel: 'double',
	kiln: false,
	gable: 'none', // none | siding | full
	cornerStyle: 'none', // none | natural | dovetail
	tape: true,
	screws: true,
	screwType: 'standard',
	loftBeam: false,
	loftJoists: false,
	loftFloor: false,
	ridge: false,
	posts: 0,
};

export function findLog(styleId, sizeId) {
	const style = LOG_STYLES.find((s) => s.id === styleId) || LOG_STYLES[0];
	const size =
		style.sizes.find((s) => s.id === sizeId) ||
		style.sizes.find((s) => s.id === style.defaultSize) ||
		style.sizes[0];
	return { style, size };
}

// Which gable choices a log allows. Half-log siding is not made for square
// logs or for the 14" double round.
export function gableChoices(styleId, sizeId) {
	const { style, size } = findLog(styleId, sizeId);
	const choices = ['none'];
	if (style.peels && GABLE_SIDING[size.stack]) choices.push('siding');
	choices.push('full');
	return choices;
}

// Natural tails are for D-logs and double round logs up to a 12" stack.
export function cornerChoices(styleId, sizeId) {
	const { style, size } = findLog(styleId, sizeId);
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
	const insideWalls = num(input.insideWalls, 0, 500, 0);
	const posts = Math.round(num(input.posts, 0, 40, 0));

	const { style, size } = findLog(input.style, input.size);
	const peel = style.peels ? (input.peel === 'single' ? 'single' : 'double') : null;
	const kiln = Boolean(input.kiln);
	const stack = size.stack;

	const basePrice = style.peels ? size[peel] : size.price;
	const logPrice = money(basePrice + (kiln ? size.kiln : 0));
	const peelWords = peel === 'single' ? 'single peeled' : peel === 'double' ? 'double peeled' : 'rough-sawn';
	const dryWords = kiln ? 'kiln dried' : 'air dried';
	const logWords = `${style.name}, ${size.label}, ${peelWords}, ${dryWords}`;

	// Courses and the wall height they really make.
	let courses = Math.floor((height * 12) / stack);
	if (height * 12 - courses * stack > 4) courses += 1;
	const wallInches = courses * stack;
	const actualHeight = `${Math.floor(wallInches / 12)}' ${wallInches % 12}"`;

	const perimeter = 2 * width + 2 * length;
	const mainSqFt = width * length;
	const loftSqFt = Math.round((mainSqFt * 2) / 3);

	const basic = [];
	const options = [];

	// Outside walls.
	const wallFeet = perimeter * courses;
	basic.push({
		key: 'walls',
		label: 'Outside walls',
		detail: logWords,
		qty: wallFeet,
		unit: 'ln ft',
		price: logPrice,
		total: money(wallFeet * logPrice),
	});

	// Inside log walls, same log.
	const insideFeet = insideWalls * courses;
	if (insideFeet > 0) {
		basic.push({
			key: 'inside',
			label: 'Inside log walls',
			detail: `${insideWalls} ft of wall, ${logWords}`,
			qty: insideFeet,
			unit: 'ln ft',
			price: logPrice,
			total: money(insideFeet * logPrice),
		});
	}

	// Gable ends.
	const gable = gableChoices(style.id, size.id).includes(input.gable) ? input.gable : 'none';
	let gableFeet = 0;
	if (gable !== 'none') {
		gableFeet = Math.ceil(Math.round(((width / 2) * 12) / stack) * width * 1.15);
		if (gable === 'full') {
			basic.push({
				key: 'gable',
				label: 'Two gable ends, full log',
				detail: `${logWords}. Figured for a 12/12 roof.`,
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
				label: 'Two gable ends, half-log siding',
				detail: `Thick natural half-log siding to match the walls, ${stack}" stack, ${siding.thickness} thick, ${peelWords}, ${dryWords}. Figured for a 12/12 roof.`,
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
	}

	const allLogFeet = wallFeet + insideFeet + gableFeet;

	// Foam tape: two strips per course, sold by the case.
	if (input.tape) {
		const tapeFeet = allLogFeet * 2;
		const cases = Math.max(1, Math.ceil(tapeFeet / FOAM_TAPE.caseFeet));
		options.push({
			key: 'tape',
			label: 'Foam gasket tape',
			detail: `3/8" x 3/8" PVC foam tape, two strips between every course (${tapeFeet.toLocaleString()} ft needed). Sold by the ${FOAM_TAPE.caseFeet.toLocaleString()} ft case.`,
			qty: cases,
			unit: cases === 1 ? 'case' : 'cases',
			price: FOAM_TAPE.casePrice,
			total: money(cases * FOAM_TAPE.casePrice),
		});
	}

	// Log screws: about 4" longer than the log, one for every 2 feet of log,
	// plus a box of 8" for the log ends and a box of 6" for the window and
	// door bucks.
	if (input.screws) {
		const kind = SCREWS[input.screwType] || SCREWS.standard;
		const screwLength = Math.min(16, stack + 4);
		const perBox = kind.perBox(screwLength);
		const needed = Math.ceil(allLogFeet / 2);
		const boxes = Math.max(1, Math.round(needed / perBox));
		options.push({
			key: 'screws-main',
			label: `${screwLength}" log screws`,
			detail: `${kind.name}, ${perBox} per box. One for every 2 feet of log (about ${needed.toLocaleString()}).`,
			qty: boxes,
			unit: boxes === 1 ? 'box' : 'boxes',
			price: kind.box[screwLength],
			total: money(boxes * kind.box[screwLength]),
		});
		options.push({
			key: 'screws-8',
			label: '8" log screws',
			detail: 'One box, for toe-screwing the log ends.',
			qty: 1,
			unit: 'box',
			price: kind.box[8],
			total: kind.box[8],
		});
		options.push({
			key: 'screws-6',
			label: '6" log screws',
			detail: 'One box, for the window and door bucks.',
			qty: 1,
			unit: 'box',
			price: kind.box[6],
			total: kind.box[6],
		});
	}

	// Loft pieces.
	if (input.loftBeam) {
		const feet = Math.ceil((length * 2) / 3);
		const price = money(LOFT_BEAM.price + (kiln ? LOFT_BEAM.kiln : 0));
		options.push({
			key: 'loft-beam',
			label: 'Log beam under the loft joists',
			detail: '10" stack double round log, flat top and bottom, double peeled.',
			qty: feet,
			unit: 'ln ft',
			price,
			total: money(feet * price),
		});
	}
	if (input.loftJoists) {
		const count = Math.ceil((length * 2) / 3 / 4) + 1;
		const feet = count * (width + 2);
		const price = money(ROUND_LOGS[10].price + (kiln ? ROUND_LOGS[10].kiln : 0));
		options.push({
			key: 'loft-joists',
			label: 'Log floor joists for the loft',
			detail: `Round logs with one flat side, 10" top. ${count} joists, about one every 4 feet, over two thirds of the main floor.`,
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
			detail: 'Kiln dried white pine. Loft area plus 10%.',
			qty: sqft,
			unit: 'sq ft',
			price: LOFT_FLOOR_SQFT,
			total: money(sqft * LOFT_FLOOR_SQFT),
		});
	}
	if (input.ridge) {
		const feet = length + 8;
		const pieces = Math.ceil(feet / 32);
		const pieceFeet = feet / pieces;
		const base = pieceFeet <= 24 ? ROUND_LOGS[12].price : LONG_LOG_12;
		const price = money(base + (kiln && pieceFeet <= 24 ? ROUND_LOGS[12].kiln : 0));
		options.push({
			key: 'ridge',
			label: 'Log ridge beam',
			detail: `12" top, double peeled, with a 4 ft overhang on each end${pieces > 1 ? `, in ${pieces} pieces` : ''}.`,
			qty: feet,
			unit: 'ln ft',
			price,
			total: money(feet * price),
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
		input: { ...input, width, length, height, corners, insideWalls, posts, gable, cornerStyle, peel, kiln },
		plan: { courses, actualHeight, perimeter, mainSqFt, loftSqFt, wallFeet, logWords },
		basic,
		options,
		basicTotal,
		optionsTotal,
		grandTotal: money(basicTotal + optionsTotal),
	};
}
