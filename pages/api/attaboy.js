// /pages/api/attaboy.js
//
// The heart and the share buttons post here: { page, what }.
// It adds one to that page's count (or takes one off when a heart is undone).
import { countAttaboy, isCountedPage } from '@/utils/attaboys/attaboys';

const KINDS = ['like', 'unlike', 'share'];

// A light brake on anyone hammering the button: 30 a minute per visitor.
// Kept in memory only, never saved.
const recent = new Map();
const tooMany = (who) => {
	const now = Date.now();
	if (recent.size > 5000) recent.clear();
	const times = (recent.get(who) || []).filter((time) => now - time < 60_000);
	times.push(now);
	recent.set(who, times);
	return times.length > 30;
};

const fromThisSite = (req) => {
	try {
		return new URL(req.headers.origin).host === req.headers.host;
	} catch {
		return false;
	}
};

export default async function handler(req, res) {
	if (req.method !== 'POST') {
		res.setHeader('Allow', ['POST']);
		return res.status(405).json({ ok: false });
	}
	if (!fromThisSite(req)) return res.status(403).json({ ok: false });

	const who = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
	if (tooMany(who)) return res.status(429).json({ ok: false });

	const { page, what } = req.body || {};

	try {
		if (!KINDS.includes(what) || !(await isCountedPage(page))) {
			return res.status(400).json({ ok: false });
		}
		await countAttaboy(page, what);
		return res.status(200).json({ ok: true });
	} catch (err) {
		console.error('Could not count the attaboy:', err);
		return res.status(500).json({ ok: false });
	}
}
