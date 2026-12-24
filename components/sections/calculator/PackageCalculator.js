'use client';

// The log package calculator. A visitor types in a size, picks a log, and
// sees a ballpark right away. The line-by-line list comes after they say
// who they are, which is what turns a visitor playing with numbers into
// someone Jeff can follow up with.
//
// The form sends the list to /api/sendPackageList, which emails it to the
// visitor and a copy to Jeff. The list opens on the page either way, so a
// visitor is never left empty-handed if the email does not go through.

import { useMemo, useState } from 'react';

import { track } from '@vercel/analytics';

import { CEILING_BOARDS, LOG_STYLES, PRICES_AS_OF, ROOF_PITCHES, SCREWS } from '@/data/calculator/prices';
import {
	DEFAULT_INPUT,
	cornerChoices,
	crossTieChoices,
	figurePackage,
	findLog,
	gableChoices,
	hasPeel,
} from '@/utils/calculator/figurePackage';

const dollars = (n, cents = false) =>
	n.toLocaleString('en-US', {
		style: 'currency',
		currency: 'USD',
		minimumFractionDigits: cents ? 2 : 0,
		maximumFractionDigits: cents ? 2 : 0,
	});

const field =
	'w-full px-0.75 py-0.5 border border-black/60 rounded bg-white text-paragraph-sm text-black focus:outline-none focus:border-black';
const labelText = 'block mb-0.25 text-paragraph-sm font-[700] text-black';
const help = 'mt-0.25 text-[0.8rem] leading-snug text-black/65';

const GABLE_WORDS = {
	none: 'None (framed gables, or figure them later)',
	siding: 'Half-log siding to match the walls',
	full: 'Full logs to match the walls',
};
const CORNER_WORDS = {
	none: 'Butt and pass, cut on site (no charge)',
	natural: 'Natural tails (log ends left round)',
	dovetail: 'Dovetails, pre-cut',
};
// The same two boxes when the walls are log siding.
const SIDING_GABLE_WORDS = {
	none: 'None (figure them later)',
	full: 'The same log siding',
};
const SIDING_CORNER_WORDS = {
	none: 'None (trim boards, or figure them later)',
	'vertical-turned-smooth': 'Turned log corners, 7" to 8", smooth',
	'vertical-turned-hewn': 'Turned log corners, 7" to 8", hand-hewn',
	'vertical-7-8': 'Natural log corners, 7" to 8"',
	'vertical-9-10': 'Natural log corners, 9" to 10"',
	'ext-dr': 'Corner extensions, double round, butt and pass',
	'ext-dr-saddle': 'Corner extensions, double round, saddle notch',
	'ext-natural': 'Corner extensions, natural tail, butt and pass',
	'ext-natural-saddle': 'Corner extensions, natural tail, saddle notch',
};

const NumberBox = ({ id, label, unit, value, onChange, min, max, step = 1, note }) => (
	<div>
		<label htmlFor={id} className={labelText}>
			{label}
		</label>
		<div className='flex items-center gap-0.5'>
			<input
				id={id}
				type='number'
				inputMode='decimal'
				min={min}
				max={max}
				step={step}
				value={value}
				onChange={(e) => onChange(e.target.value)}
				className={field}
			/>
			{unit && <span className='text-paragraph-sm text-black/70'>{unit}</span>}
		</div>
		{note && <p className={help}>{note}</p>}
	</div>
);

const Check = ({ id, checked, onChange, children, note, disabled = false }) => (
	<label
		htmlFor={id}
		className={`flex items-start gap-0.5 ${disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'}`}
	>
		<input
			id={id}
			type='checkbox'
			checked={checked}
			disabled={disabled}
			onChange={(e) => onChange(e.target.checked)}
			className='mt-[0.3rem] size-[1.05rem] shrink-0 accent-[#704D02]'
		/>
		<span>
			<span className='block text-paragraph-sm font-[600] text-black'>{children}</span>
			{note && <span className='block text-[0.8rem] leading-snug text-black/65'>{note}</span>}
		</span>
	</label>
);

const Lines = ({ title, lines, total }) => (
	<div>
		<h3 className='!text-[1.15rem] font-[700] text-white'>{title}</h3>
		<div className='mt-0.5 divide-y divide-white/15 border-y border-white/15'>
			{lines.map((line) => (
				<div key={line.key} className='grid grid-cols-[1fr_auto] gap-x-1 py-0.75'>
					<div>
						<p className='text-paragraph font-[700]'>{line.label}</p>
						<p className='text-paragraph-sm opacity-75'>{line.detail}</p>
						<p className='text-paragraph-sm text-gold'>
							{line.qty.toLocaleString()} {line.unit} x {dollars(line.price, true)}
						</p>
					</div>
					<p className='text-paragraph font-[700] tabular-nums'>{dollars(line.total, true)}</p>
				</div>
			))}
		</div>
		<p className='mt-0.5 flex justify-between text-paragraph font-[700]'>
			<span>{title} total</span>
			<span className='tabular-nums'>{dollars(total, true)}</span>
		</p>
	</div>
);

const PackageCalculator = ({ phone = '715-887-2550' }) => {
	const [input, setInput] = useState(DEFAULT_INPUT);
	const [who, setWho] = useState({ name: '', email: '', phone: '', where: '', website: '' });
	const [unlocked, setUnlocked] = useState(false);
	const [formNote, setFormNote] = useState('');
	const [sending, setSending] = useState(false);
	const [sentNote, setSentNote] = useState('');

	const set = (key) => (value) => setInput((old) => ({ ...old, [key]: value }));

	// Changing the log style resets the size, and drops a gable or corner
	// choice that the new log does not allow.
	const tidy = (next) => {
		const { style, size } = findLog(next.style, next.size);
		const gables = gableChoices(style.id, size.id);
		const cornersOk = cornerChoices(style.id, size.id);
		return {
			...next,
			size: size.id,
			gable: gables.includes(next.gable) ? next.gable : 'none',
			cornerStyle: cornersOk.includes(next.cornerStyle) ? next.cornerStyle : 'none',
		};
	};
	const setStyle = (styleId) =>
		setInput((old) => {
			const style = LOG_STYLES.find((s) => s.id === styleId);
			return tidy({ ...old, style: styleId, size: style.defaultSize });
		});
	const setSize = (sizeId) => setInput((old) => tidy({ ...old, size: sizeId }));

	const result = useMemo(() => figurePackage(input), [input]);
	const { style, size } = findLog(input.style, input.size);
	const gables = gableChoices(style.id, size.id);
	const cornerList = cornerChoices(style.id, size.id);
	const tieList = crossTieChoices(result.input.width);
	const squareSizes = LOG_STYLES.find((s) => s.id === 'square').sizes;
	const isSiding = Boolean(style.siding);
	const peels = hasPeel(size);
	const gableWords = isSiding ? SIDING_GABLE_WORDS : GABLE_WORDS;
	const cornerWords = isSiding ? SIDING_CORNER_WORDS : CORNER_WORDS;
	const digits = phone.replace(/\D/g, '');

	// Sends the list. Whatever the email service says, the list opens on the
	// page, with a line telling the visitor what happened.
	const askForList = async (e) => {
		e.preventDefault();
		if (sending) return;
		if (!who.name.trim() || (!who.email.trim() && !who.phone.trim())) {
			setFormNote('Please give your name and an email or a phone number.');
			return;
		}
		setFormNote('');
		setSending(true);
		let note = `We could not send the email just now, so here is your list. To talk it over, text Jeff at ${phone}.`;
		try {
			const res = await fetch('/api/sendPackageList', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...who, input }),
			});
			const data = await res.json().catch(() => ({}));
			if (res.ok && data.success) {
				note = data.emailed
					? `Sent. Your list is on its way to ${who.email.trim()}, and here it is, too. If you don't see the email in a few minutes, check your junk folder and check that the address is right. If it's wrong, use "Send it again" below.`
					: 'Jeff has a copy of your list. Here it is.';
			}
		} catch (err) {
			// Keep the "could not send" note.
		}
		track('Calculator - List Requested', { ballpark: result.grandTotal });
		setSentNote(note);
		setSending(false);
		setUnlocked(true);
	};

	return (
		<div className='grid gap-2 pb-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-3 lg:pb-0'>
			{/* What the visitor fills in */}
			<div className='space-y-1.5 rounded-lg bg-white p-1.25 text-black lg:p-2'>
				<div>
					<h2 className='!text-[1.35rem] font-[700] text-black'>1. Size of the building</h2>
					<div className='mt-0.75 grid grid-cols-3 gap-0.75'>
						<NumberBox id='width' label='Width' unit='ft' min={8} max={80} value={input.width} onChange={set('width')} />
						<NumberBox id='length' label='Length' unit='ft' min={8} max={200} value={input.length} onChange={set('length')} />
						<NumberBox id='height' label='Wall height' unit='ft' min={7} max={20} value={input.height} onChange={set('height')} />
					</div>
					<div className='mt-0.75 grid grid-cols-3 items-end gap-0.75'>
						<div>
							<label htmlFor='pitch' className={labelText}>
								Roof pitch
							</label>
							<select id='pitch' value={result.input.pitch} onChange={(e) => set('pitch')(Number(e.target.value))} className={field}>
								{ROOF_PITCHES.map((p) => (
									<option key={p} value={p}>
										{p}/12
									</option>
								))}
							</select>
						</div>
						<p className={`${help} col-span-2 pb-0.25`}>
							Sets how tall the gable ends are. It also sets the length of log rafters and the roof area for
							ceiling boards.
						</p>
					</div>
					<div className='mt-0.75 grid grid-cols-2 gap-0.75'>
						<NumberBox
							id='corners'
							label='Outside corners'
							min={4}
							max={20}
							value={input.corners}
							onChange={set('corners')}
							note='A plain rectangle has 4. More corners only change how many natural tails or dovetails are figured.'
						/>
						<NumberBox
							id='extraWalls'
							label='Additional log walls'
							unit='ft'
							min={0}
							max={500}
							value={input.extraWalls}
							onChange={set('extraWalls')}
							note='Total length. For a cut-up shape, or a log wall inside to carry the loft.'
						/>
					</div>
					<p className={`${help} !mt-1.25`}>
						For a building with jogs in it, enter the overall footprint. The distance around comes out the same when
						a corner steps in, so the log count holds. The square footage will read a little high.
					</p>
					{Number(input.extraWalls) > 0 && (
						<div className='mt-0.75'>
							<label htmlFor='extraWallLog' className={labelText}>
								Log for the additional walls
							</label>
							<select
								id='extraWallLog'
								value={input.extraWallLog}
								onChange={(e) => set('extraWallLog')(e.target.value)}
								className={field}
							>
								<option value='same'>{isSiding ? 'Same log siding as the walls' : 'Same log as the outside walls'}</option>
								{squareSizes.map((s) => (
									<option key={s.id} value={s.id}>
										Square log, {s.label}
									</option>
								))}
							</select>
						</div>
					)}
				</div>

				<div>
					<h2 className='!text-[1.35rem] font-[700] text-black'>2. The logs</h2>
					<div className='mt-0.75 grid grid-cols-2 gap-0.5 sm:grid-cols-4'>
						{LOG_STYLES.map((s) => (
							<button
								key={s.id}
								type='button'
								onClick={() => setStyle(s.id)}
								aria-pressed={input.style === s.id}
								className={`rounded border px-0.75 py-0.5 text-left transition-colors ${
									input.style === s.id
										? 'border-darkGold bg-darkGold text-white'
										: 'border-black/40 bg-white text-black hover:border-black'
								}`}
							>
								<span
									className={`block text-paragraph-sm font-[700] ${
										input.style === s.id ? 'text-white' : 'text-black'
									}`}
								>
									{s.name}
								</span>
							</button>
						))}
					</div>
					<p className={help}>{style.blurb}</p>

					<div className='mt-0.75 grid gap-0.75 sm:grid-cols-2'>
						<div className={peels ? '' : 'sm:col-span-2'}>
							<label htmlFor='size' className={labelText}>
								{isSiding ? 'Siding' : 'Log size'}
							</label>
							<select id='size' value={size.id} onChange={(e) => setSize(e.target.value)} className={field}>
								{style.sizes.map((s) => (
									<option key={s.id} value={s.id}>
										{s.label}
									</option>
								))}
							</select>
						</div>
						{peels && (
							<div>
								<label htmlFor='peel' className={labelText}>
									Peel
								</label>
								<select id='peel' value={input.peel} onChange={(e) => set('peel')(e.target.value)} className={field}>
									<option value='double'>Double peeled (recommended)</option>
									<option value='single'>Single peeled</option>
								</select>
							</div>
						)}
					</div>

					{size.kilnDried && (
						<p className={help}>Always kiln dried. The actual size is 1 1/2&quot; x 6 3/4&quot;.</p>
					)}

					<div className='mt-0.75 grid gap-0.75 sm:grid-cols-2'>
						<div>
							<label htmlFor='gable' className={labelText}>
								Gable ends
							</label>
							<select id='gable' value={result.input.gable} onChange={(e) => set('gable')(e.target.value)} className={field}>
								{gables.map((g) => (
									<option key={g} value={g}>
										{gableWords[g]}
									</option>
								))}
							</select>
						</div>
						<div>
							<label htmlFor='cornerStyle' className={labelText}>
								Corners
							</label>
							<select
								id='cornerStyle'
								value={result.input.cornerStyle}
								onChange={(e) => set('cornerStyle')(e.target.value)}
								className={field}
							>
								{cornerList.map((c) => (
									<option key={c} value={c}>
										{cornerWords[c]}
									</option>
								))}
							</select>
						</div>
					</div>

					{result.input.gable !== 'none' && (
						<div className='mt-0.75 grid gap-0.75 sm:grid-cols-2'>
							<NumberBox
								id='gableCount'
								label='How many gable ends'
								min={1}
								max={8}
								value={input.gableCount}
								onChange={set('gableCount')}
							/>
							<p className={`${help} sm:pt-1.5`}>
								Each one is the triangle from the peak down to the wall, at the {result.plan.pitch}/12 roof pitch
								picked above, plus 15% for cuts.
							</p>
						</div>
					)}

					{isSiding && (
						<div className='mt-0.75 grid gap-0.75 sm:grid-cols-2'>
							<p className={help}>
								Log corners stand at each outside corner, notched to match the siding. Turned corners are
								uniform posts, smooth or hand-hewn. Natural log corners vary like the logs. Usually 7&quot; to
								8&quot; for siding under a 10&quot; stack, and 9&quot; to 10&quot; for 10&quot; and up.
								{String(result.input.cornerStyle).startsWith('ext-') &&
									' Corner extensions: butt and pass takes one per course at each corner. Saddle notch takes two, and the first piece of siding on one wall is ripped in half so the courses stagger. Expect some cutting and scribing to match the siding to them.'}
							</p>
							<NumberBox
								id='insideCorners'
								label='Inside corners'
								min={0}
								max={40}
								value={input.insideCorners}
								onChange={set('insideCorners')}
								note='How many. A 4" x 4" hand-hewn piece stands in each one.'
							/>
						</div>
					)}

					<div className='mt-0.75'>
						<Check
							id='kiln'
							checked={input.kiln}
							onChange={set('kiln')}
							note='Kiln drying sets the pitch and takes about 4 weeks in the kiln. Air drying takes months: 6 months to a year for big logs, less for D-logs and square logs, depending on size. Either way, allow time for peeling, packaging and your place in line with other orders.'
						>
							Kiln dry the logs (recommended)
						</Check>
					</div>
				</div>

				<div>
					<h2 className='!text-[1.35rem] font-[700] text-black'>3. What goes with them</h2>
					<div className='mt-0.75 space-y-0.75'>
						<Check
							id='tape'
							checked={input.tape}
							onChange={set('tape')}
							note={
								isSiding
									? 'One strip under half-log siding. Tongue and groove siding does not use it.'
									: 'Two strips between every course.'
							}
						>
							Foam gasket tape
						</Check>
						<div>
							<Check
								id='screws'
								checked={input.screws}
								onChange={set('screws')}
								note={
									isSiding
										? 'Siding fasteners are not included. A box of 16" log screws is added when you pick big timbers below.'
										: 'One for every 2 feet of log, plus a box for the log ends and a box for the window and door bucks.'
								}
							>
								Log screws
							</Check>
							{input.screws && (
								<select
									aria-label='Kind of log screw'
									value={input.screwType}
									onChange={(e) => set('screwType')(e.target.value)}
									className={`${field} mt-0.5`}
								>
									{Object.entries(SCREWS).map(([id, kind]) => (
										<option key={id} value={id}>
											{kind.name}
										</option>
									))}
								</select>
							)}
						</div>
						<p className='pt-0.25 text-paragraph-sm font-[700] text-black'>The loft</p>
						<div>
							<label htmlFor='loftJoists' className={labelText}>
								Loft floor joists
							</label>
							<select id='loftJoists' value={input.loftJoists} onChange={(e) => set('loftJoists')(e.target.value)} className={field}>
								<option value='none'>None</option>
								<option value='dr'>Double round logs, to match the wall logs</option>
								<option value='sq-8x8'>Square 8&quot; x 8&quot; timbers</option>
								<option value='sq-8x10'>Square 8&quot; x 10&quot; timbers, for longer spans</option>
							</select>
							<p className={help}>Flat top and bottom, so they sit on the beam with no scribing. About one every 4 feet.</p>
						</div>
						<Check id='loftBeam' checked={input.loftBeam} onChange={set('loftBeam')} note='Carries log floor joists, or a framed floor set on top of it.'>
							Log beam to carry the loft
						</Check>
						<Check id='loftFloor' checked={input.loftFloor} onChange={set('loftFloor')} note='The loft floor is also the ceiling below.'>
							Loft floor, 2&quot; x 8&quot; tongue and groove
						</Check>
						<Check id='stairs' checked={input.stairs} onChange={set('stairs')} note='An estimated cost to use as an allowance. Every set is custom, priced once the plan is set.'>
							Slab stairs to the loft
						</Check>

						<p className='pt-0.25 text-paragraph-sm font-[700] text-black'>The roof</p>
						<Check
							id='ridge'
							checked={input.ridge}
							onChange={set('ridge')}
							note='14" top, with a 4 ft overhang on each end. Usually in two pieces, spliced over a post at the loft, with the big ends out.'
						>
							Log ridge beam
						</Check>
						<p className='pt-0.5 text-paragraph-sm font-[700] text-black'>
							Pick one or the other: log rafters or log purlins.
						</p>
						<Check
							id='rafters'
							checked={input.roofLogs === 'rafters'}
							disabled={input.roofLogs === 'purlins'}
							onChange={(on) => set('roofLogs')(on ? 'rafters' : 'none')}
							note='Run from the ridge down to the eaves, giving the 4 ft overhang. One every 4 feet, with log blocking scribed in between each one on site by the builder.*'
						>
							Log rafters
						</Check>
						<Check
							id='purlins'
							checked={input.roofLogs === 'purlins'}
							disabled={input.roofLogs === 'rafters'}
							onChange={(on) => set('roofLogs')(on ? 'purlins' : 'none')}
							note='Run the length of the building, carried on log trusses or log posts inside, with log blocking scribed in between them at the gable ends on site by the builder.*'
						>
							Log purlins
						</Check>
						<p className={help}>
							* Log rafters and purlins take a lot of scribing and fitting, so they call for someone who knows log
							work. Parallel chord trusses with decorative logs are a more do-it-yourself friendly way to get the
							look. Ask Jeff.
						</p>
						<div className='grid grid-cols-2 gap-0.75'>
							<NumberBox id='crossTies' label='Log cross ties' min={0} max={12} value={input.crossTies} onChange={set('crossTies')} note='How many. Usually 1 or 2.' />
							<div>
								<label htmlFor='crossTieSize' className={labelText}>
									Cross tie size
								</label>
								{tieList.length > 0 ? (
									<select
										id='crossTieSize'
										value={tieList.some((t) => t.id === input.crossTieSize) ? input.crossTieSize : tieList[0].id}
										onChange={(e) => set('crossTieSize')(e.target.value)}
										className={field}
									>
										{tieList.map((t) => (
											<option key={t.id} value={t.id}>
												{t.label}
											</option>
										))}
									</select>
								) : (
									<p className={help}>Over 32 ft wide: call or text Jeff for cross ties.</p>
								)}
							</div>
						</div>
						<div>
							<label htmlFor='ceiling' className={labelText}>
								Roof ceiling boards
							</label>
							<select id='ceiling' value={input.ceiling} onChange={(e) => set('ceiling')(e.target.value)} className={field}>
								<option value='none'>None</option>
								{CEILING_BOARDS.map((b) => (
									<option key={b.id} value={b.id}>
										{b.label}
									</option>
								))}
							</select>
							<p className={help}>
								Your roof is about {result.plan.roofSqFt.toLocaleString()} sq ft, with 4 ft overhangs all the way around.
							</p>
						</div>

						<div className='max-w-[14rem]'>
							<NumberBox id='posts' label='Log posts' min={0} max={40} value={input.posts} onChange={set('posts')} note='How many, 8" top, as tall as the wall.' />
						</div>
					</div>
				</div>
			</div>

			{/* What they get back */}
			<div className='space-y-1.5 lg:sticky lg:top-[9.5rem] lg:self-start'>
				<div id='ballpark' className='scroll-mt-[7rem] rounded-lg border border-gold/60 bg-white/5 p-1.25 lg:p-2'>
					<p className='text-overline text-gold'>Your ballpark</p>
					<p className='mt-0.25 !text-[clamp(2.25rem,4.5vw,3.5rem)] font-[700] leading-none text-white tabular-nums'>
						{dollars(result.grandTotal)}
					</p>
					<p className='mt-0.5 text-paragraph-sm opacity-80'>{result.plan.logWords}</p>

					<dl className='mt-1 grid grid-cols-2 gap-x-1 gap-y-0.5 text-paragraph-sm'>
						<dt className='opacity-75'>Log package</dt>
						<dd className='text-right font-[700] tabular-nums'>{dollars(result.basicTotal)}</dd>
						<dt className='opacity-75'>What goes with it</dt>
						<dd className='text-right font-[700] tabular-nums'>{dollars(result.optionsTotal)}</dd>
					</dl>

					<dl className='mt-1 grid grid-cols-2 gap-x-1 gap-y-0.25 border-t border-white/15 pt-1 text-paragraph-sm'>
						<dt className='opacity-75'>{result.plan.isSiding ? 'Courses of siding' : 'Courses of logs'}</dt>
						<dd className='text-right'>
							{result.plan.courses} ({result.plan.actualHeight} wall)
						</dd>
						<dt className='opacity-75'>Around the building</dt>
						<dd className='text-right'>{result.plan.perimeter.toLocaleString()} ft</dd>
						<dt className='opacity-75'>{result.plan.isSiding ? 'Wall siding' : 'Wall logs'}</dt>
						<dd className='text-right'>{result.plan.wallFeet.toLocaleString()} ln ft</dd>
						<dt className='opacity-75'>Main floor</dt>
						<dd className='text-right'>{result.plan.mainSqFt.toLocaleString()} sq ft</dd>
						<dt className='opacity-75'>Loft (two thirds of main)</dt>
						<dd className='text-right'>{result.plan.loftSqFt.toLocaleString()} sq ft</dd>
						<dt className='opacity-75'>Roof, {result.plan.pitch}/12, with 4 ft overhangs</dt>
						<dd className='text-right'>{result.plan.roofSqFt.toLocaleString()} sq ft</dd>
					</dl>

					<p className='mt-1 text-[0.8rem] leading-snug opacity-70'>
						A ballpark for the log package only, at {PRICES_AS_OF} prices. Windows and doors are not taken out of the
						wall footage; that covers waste. Not included: shipping, labor, foundation, subfloor, roof system, interior
						framed walls, windows, doors and plans. For an exact price, send Jeff your plan.
					</p>
				</div>

				{!unlocked ? (
					<form onSubmit={askForList} className='rounded-lg bg-white p-1.25 text-black lg:p-2'>
						<h2 className='!text-[1.35rem] font-[700] text-black'>Get the line-by-line list in your email</h2>
						<p className='mt-0.25 text-paragraph-sm text-black/75'>
							You get every piece, the footage and the price of each. Jeff also gets a copy, so he can answer
							questions about your numbers. It gives us both a record, and it puts the list in your inbox.
						</p>
						<div className='mt-0.75 grid gap-0.5 sm:grid-cols-2'>
							<input aria-label='Your name' placeholder='First and last name' value={who.name} onChange={(e) => setWho({ ...who, name: e.target.value })} className={field} />
							<input aria-label='Where you plan to build' placeholder='Building where? (city, state)' value={who.where} onChange={(e) => setWho({ ...who, where: e.target.value })} className={field} />
							<input aria-label='Email' type='email' placeholder='Email' value={who.email} onChange={(e) => setWho({ ...who, email: e.target.value })} className={field} />
							<input aria-label='Phone' type='tel' placeholder='Phone (text is fine)' value={who.phone} onChange={(e) => setWho({ ...who, phone: e.target.value })} className={field} />
						</div>
						{/* Honeypot: real visitors never see or fill this box. */}
						<div
							aria-hidden='true'
							style={{ position: 'absolute', left: '-9999px', top: '-9999px', height: 0, width: 0, overflow: 'hidden' }}
						>
							<label htmlFor='calc-website'>Leave this field blank</label>
							<input
								type='text'
								id='calc-website'
								name='website'
								value={who.website}
								onChange={(e) => setWho({ ...who, website: e.target.value })}
								tabIndex={-1}
								autoComplete='off'
							/>
						</div>
						{formNote && <p className='mt-0.5 text-paragraph-sm font-[600] text-[#9B1C1C]'>{formNote}</p>}
						<div className='mt-0.75 flex flex-wrap items-center gap-1'>
							<button
								type='submit'
								disabled={sending}
								className='rounded bg-darkGold px-1.25 py-0.75 text-button text-white transition-opacity hover:opacity-90 disabled:opacity-60'
							>
								{sending ? 'Sending...' : 'Send me the list'}
							</button>
							<a href={`sms:+1${digits}`} className='text-paragraph-sm font-[700] text-darkGold underline'>
								or text Jeff at {phone}
							</a>
						</div>
						<p className='mt-0.75 text-[0.8rem] leading-snug text-black/65'>
							Give your name and an email or a phone number. With a phone number only, the list opens here and
							Jeff gets the copy.
						</p>
					</form>
				) : (
					<div className='space-y-1.5 rounded-lg border border-white/20 bg-white/5 p-1.25 lg:p-2'>
						{sentNote && <p className='rounded border border-gold/60 p-0.75 text-paragraph-sm text-white'>{sentNote}</p>}
						<Lines title='Log package' lines={result.basic} total={result.basicTotal} />
						{result.options.length > 0 && (
							<Lines title='What goes with it' lines={result.options} total={result.optionsTotal} />
						)}
						<p className='flex justify-between border-t border-gold/60 pt-0.75 !text-[1.25rem] font-[700] text-white'>
							<span>Ballpark total</span>
							<span className='tabular-nums'>{dollars(result.grandTotal, true)}</span>
						</p>
						<div className='flex flex-wrap items-center gap-1'>
							<a href={`sms:+1${digits}`} className='rounded bg-gold px-1.25 py-0.75 text-button text-black transition-colors hover:bg-darkGold hover:text-white'>
								Text Jeff about these numbers
							</a>
							<button type='button' onClick={() => setUnlocked(false)} className='text-paragraph-sm text-gold underline'>
								Send it again
							</button>
						</div>
					</div>
				)}
			</div>

			{/* On a phone the price is a long way below the boxes, so it also
			    rides along the bottom of the screen. */}
			<a
				href='#ballpark'
				className='fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-1 border-t border-gold/60 bg-black px-1 py-0.75 lg:hidden'
			>
				<span className='text-paragraph-sm'>Your ballpark</span>
				<span className='text-paragraph font-[700] text-gold tabular-nums'>
					{dollars(result.grandTotal)} &darr;
				</span>
			</a>
		</div>
	);
};

export default PackageCalculator;
