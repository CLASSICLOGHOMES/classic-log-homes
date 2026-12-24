// data/calculator/prices.js
//
// Every price the package calculator uses, in one place.
// Source: Classic Log Homes Direct Price Guide, prices effective October 2026,
// plus the November 2026 screw and foam tape prices.
// When the price guide changes, change the numbers here and nowhere else.
//
// All log prices are dollars per lineal foot. "kiln" is the added cost per
// lineal foot for kiln drying.

export const PRICES_AS_OF = 'October 2026';

// Wall logs. "stack" is the height one log adds to the wall, in inches.
export const LOG_STYLES = [
	{
		id: 'd-log',
		name: 'D-Log',
		blurb: 'Natural and hand-hewn outside, flat inside.',
		peels: true,
		sizes: [
			{ id: 'd-8-7.5', label: '8" stack x 7.5" average thickness', stack: 8, single: 7.29, double: 8.62, kiln: 2.61 },
			{ id: 'd-8-9.5', label: '8" stack x 9.5" average thickness', stack: 8, single: 8.88, double: 10.23, kiln: 3.09 },
			{ id: 'd-10-11', label: '10" stack x 11" average thickness', stack: 10, single: 12.69, double: 14.04, kiln: 4.68 },
			{ id: 'd-12-12', label: '12" stack x 12" average thickness', stack: 12, single: 17.24, double: 18.85, kiln: 6.42 },
		],
		defaultSize: 'd-8-9.5',
	},
	{
		id: 'double-round',
		name: 'Double Round',
		blurb: 'Natural and hand-hewn inside and out, flat top and bottom.',
		peels: true,
		sizes: [
			{ id: 'dr-6-9', label: '6" stack, 9" average diameter', stack: 6, single: 8.62, double: 10.1, kiln: 2.7 },
			{ id: 'dr-8-11', label: '8" stack, 11" average diameter', stack: 8, single: 10.34, double: 12.06, kiln: 3.7 },
			{ id: 'dr-10-13', label: '10" stack, 13" average diameter', stack: 10, single: 15.17, double: 17.37, kiln: 5.55 },
			{ id: 'dr-12-15', label: '12" stack, 15" average diameter', stack: 12, single: 20.57, double: 22.64, kiln: 7.77 },
			{ id: 'dr-14-18', label: '14" stack, 18" average diameter', stack: 14, single: 28.21, double: 30.53, kiln: 9.84 },
		],
		defaultSize: 'dr-8-11',
	},
	{
		id: 'square',
		name: 'Square Log',
		blurb: 'Rough-sawn, with all four corners drawknifed to a natural chamfer.',
		peels: false,
		sizes: [
			{ id: 'sq-8-6', label: '8" stack x 6" thick', stack: 8, price: 5.4, kiln: 2.11 },
			{ id: 'sq-8-8', label: '8" stack x 8" thick', stack: 8, price: 6.83, kiln: 2.81 },
			{ id: 'sq-10-6', label: '10" stack x 6" thick', stack: 10, price: 6.83, kiln: 2.81 },
			{ id: 'sq-10-8', label: '10" stack x 8" thick', stack: 10, price: 9.05, kiln: 3.53 },
			{ id: 'sq-10-10', label: '10" stack x 10" thick', stack: 10, price: 12.12, kiln: 4.24 },
			{ id: 'sq-12-6', label: '12" stack x 6" thick', stack: 12, price: 9.42, kiln: 3.66 },
			{ id: 'sq-12-8', label: '12" stack x 8" thick', stack: 12, price: 12.12, kiln: 4.24 },
			{ id: 'sq-12-12', label: '12" stack x 12" thick', stack: 12, price: 18.22, kiln: 6.35 },
		],
		defaultSize: 'sq-10-8',
	},
	// Log siding for a framed wall. "stack" is the height one course covers.
	// The 2x8 tongue and groove is always kiln dried (actual 1 1/2" x 6 3/4").
	// The half-log sidings are peeled and dried like the logs.
	{
		id: 'siding',
		name: 'Log Siding',
		blurb: 'For a framed wall. Figured for one side of the wall, outside or inside.',
		peels: false,
		siding: true,
		sizes: [
			{ id: 'sd-2x8-hewn', label: '2" x 8" tongue and groove, hand-hewn', stack: 6.75, price: 2.45, kiln: 0, kilnDried: true },
			{ id: 'sd-2x8-smooth', label: '2" x 8" tongue and groove, smooth', stack: 6.75, price: 2.01, kiln: 0, kilnDried: true },
			{ id: 'sd-half-6', label: 'Thick natural half-log, 6" stack, 2" thick', stack: 6, single: 3.33, double: 3.94, kiln: 1.02 },
			{ id: 'sd-half-8', label: 'Thick natural half-log, 8" stack, 3" thick', stack: 8, single: 4.44, double: 4.92, kiln: 1.26 },
			{ id: 'sd-half-10', label: 'Thick natural half-log, 10" stack, 4" thick', stack: 10, single: 7.38, double: 7.53, kiln: 2.22 },
			{ id: 'sd-half-12', label: 'Thick natural half-log, 12" stack, 5" thick', stack: 12, single: 10.23, double: 10.97, kiln: 3.09 },
			{ id: 'sd-xhalf-6', label: 'Extra thick natural half-log, 6" stack, 3 1/2" thick', stack: 6, single: 4.31, double: 4.92, kiln: 1.28 },
			{ id: 'sd-xhalf-8', label: 'Extra thick natural half-log, 8" stack, 4 1/2" thick', stack: 8, single: 5.81, double: 6.53, kiln: 1.74 },
			{ id: 'sd-xhalf-10', label: 'Extra thick natural half-log, 10" stack, 6" thick', stack: 10, single: 9.6, double: 10.49, kiln: 2.87 },
			{ id: 'sd-xhalf-12', label: 'Extra thick natural half-log, 12" stack, 7 1/2" thick', stack: 12, single: 12.21, double: 13.04, kiln: 3.66 },
		],
		defaultSize: 'sd-2x8-hewn',
	},
];

// Roof pitches the calculator offers, as rise in inches per 12" of run.
export const ROOF_PITCHES = [4, 5, 6, 7, 8, 9, 10, 12];
export const DEFAULT_PITCH = 12;

// Corners for log siding.
// Vertical log outside corners, notched to match the siding: per lineal
// foot. Turned corners are uniform 7" to 8" posts, smooth or hand-hewn;
// natural log corners vary like the logs, by average diameter. The price
// guide has one 7" to 8" price, used for all three of that size.
// Half-log corner extensions: priced each, by stack height. They carry the
// full-log tail outside the wall and come attached to the half-log siding.
// Inside corners: 4" x 4" hand-hewn, per lineal foot.
export const SIDING_CORNERS = {
	insidePerFoot: 4.94,
	vertical: {
		'turned-smooth': { words: 'Turned log posts, uniform, 7" to 8", smooth', price: 13.04, kiln: 2.96 },
		'turned-hewn': { words: 'Turned log posts, uniform, 7" to 8", hand-hewn', price: 13.04, kiln: 2.96 },
		'7-8': { words: 'Natural logs, 7" to 8"', price: 13.04, kiln: 2.96 },
		'9-10': { words: 'Natural logs, 9" to 10"', price: 16.87, kiln: 5.75 },
	},
	extensions: {
		6: { dr: 36.63, natural: 46.81 },
		8: { dr: 42.74, natural: 61.05 },
		10: { dr: 61.05, natural: 69.19 },
	},
};

// Thick, natural, half-log siding for the gable ends, by stack height.
export const GABLE_SIDING = {
	6: { thickness: '2"', single: 3.33, double: 3.94, kiln: 1.02 },
	8: { thickness: '3"', single: 4.44, double: 4.92, kiln: 1.26 },
	10: { thickness: '4"', single: 7.38, double: 7.53, kiln: 2.22 },
	12: { thickness: '5"', single: 10.23, double: 10.97, kiln: 3.09 },
};

// Corner work, priced each, by stack height. Does not include log footage.
// Natural tails: one tail per course at each corner.
// Dovetails: two cuts per course at each corner.
export const CORNER_PRICES = {
	natural: { 6: 36.63, 8: 36.63, 10: 40.7, 12: 44.77 },
	dovetail: { 6: 40.7, 8: 40.7, 10: 44.77, 12: 61.05 },
};

// Round logs for posts, rafters, joists and ridge logs, 8' to 24', by top
// diameter in inches.
export const ROUND_LOGS = {
	6: { price: 9.34, kiln: 2.24 },
	8: { price: 10.34, kiln: 2.96 },
	10: { price: 15.41, kiln: 4.63 },
	12: { price: 18.85, kiln: 6.66 },
	14: { price: 22.29, kiln: 8.88 },
	16: { price: 29.14, kiln: 11.58 },
	18: { price: 30.97, kiln: 14.28 },
	20: { price: 36.85, kiln: 17.0 },
};

// Long round logs, 26' to 32' (the "Collar Ties" table), by top diameter.
// Over 32' is a call for availability and price.
export const LONG_LOGS = [
	{ id: '9-10', label: '9" to 10" top', price: 26.97 },
	{ id: '11-12', label: '11" to 12" top', price: 32.06 },
	{ id: '13-14', label: '13" to 14" top', price: 37.15 },
	{ id: '15-16', label: '15" to 16" top', price: 42.74 },
];
export const LONG_LOG_12 = 32.06;

// 3" thick, kiln dried white pine slabs, 16" to 20" wide, price each by
// length in feet. Used for the stair allowance.
export const SLABS = { 8: 132, 10: 165, 12: 210, planing: 10 };

// Stair allowance. Stringers are one full-length slab each, figured per foot
// at the 12 ft slab rate until there is a price for long slabs from the mill.
// Risers are rough-sawn 2x8 behind each tread, per lineal foot.
export const STAIRS = { stringerPerFoot: 17.5, riserPerFoot: 1.75, treadFeet: 4 };

// Boards for the roof ceiling, price per square foot.
export const CEILING_BOARDS = [
	{ id: '1x8', label: '1" x 8" tongue and groove paneling', sqft: 2.17 },
	{ id: '1x6', label: '1" x 6" tongue and groove paneling', sqft: 2.28 },
	{ id: '2x8', label: '2" x 8" tongue and groove', sqft: 3.52 },
];

// 10" stack double round log, used as the beam under the loft joists.
export const LOFT_BEAM = { price: 17.37, kiln: 5.55 };

// 2" x 8" tongue and groove for the loft floor, per square foot.
export const LOFT_FLOOR_SQFT = 3.52;

// 3/8" x 3/8" PVC foam tape. Sold by the case only.
export const FOAM_TAPE = { caseFeet: 1000, casePrice: 200 };

// Log screws, price per box, by length in inches.
export const SCREWS = {
	standard: {
		name: 'Standard log screws',
		perBox: () => 250,
		box: { 6: 165, 8: 220, 10: 250, 12: 275, 14: 305, 16: 420 },
	},
	heavy: {
		name: 'Heavy-duty hex head log screws',
		perBox: (length) => (length >= 14 ? 150 : 250),
		box: { 6: 340, 8: 395, 10: 450, 12: 525, 14: 365, 16: 410 },
	},
};
