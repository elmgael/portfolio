// Builds the social link-preview image (public/og.png, 1200×630) and the PNG/ICO favicons
// from public/favicon.svg. Run with: npm run og
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { home, sampleLand } from '../src/data/land-dots.mjs';

const require = createRequire(import.meta.url);
const font = (pkg, file) => readFileSync(require.resolve(`${pkg}/files/${file}`));

// Site palette (see src/styles/global.css).
const C = {
	bg: '#0d0c0b',
	surface: '#181614',
	text: '#f4efe7',
	muted: '#a0978a',
	border: '#2a2622',
	accent: '#d9a8b6',
	accent2: '#eeced0',
};

const W = 1200;
const H = 630;
const svgUri = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

/* ---------- Background grid + dotted globe, drawn as one SVG ---------- */
function backgroundSvg() {
	const R = 228; // globe radius
	const cx = 900;
	const cy = 315;
	const r = R * 0.965;
	const rad = Math.PI / 180;
	const l0 = (home.lon + 12) * rad;
	const s0 = Math.sin((home.lat - 14) * rad);
	const c0 = Math.cos((home.lat - 14) * rad);
	const project = (lon, lat) => {
		const d = lon * rad - l0;
		const sl = Math.sin(lat * rad);
		const cl = Math.cos(lat * rad);
		return { depth: s0 * sl + c0 * cl * Math.cos(d), x: cl * Math.sin(d), y: c0 * sl - s0 * cl * Math.cos(d) };
	};

	const dots = sampleLand();
	let circles = '';
	for (let i = 0; i < dots.length; i += 2) {
		const p = project(dots[i], dots[i + 1]);
		if (p.depth <= 0) continue;
		circles += `<circle cx="${(cx + r * p.x).toFixed(1)}" cy="${(cy - r * p.y).toFixed(1)}" r="${(2.7 * (0.55 + 0.45 * p.depth)).toFixed(2)}" fill="${C.text}" fill-opacity="${(0.12 + 0.55 * p.depth).toFixed(2)}"/>`;
	}

	const h = project(home.lon, home.lat);
	const hx = cx + r * h.x;
	const hy = cy - r * h.y;

	let grid = '';
	for (let x = 0; x <= W; x += 56) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
	for (let y = 0; y <= H; y += 56) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;

	return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
	<defs>
		<radialGradient id="ocean" cx="0.31" cy="0.27" r="0.75">
			<stop offset="0" stop-color="${C.surface}"/><stop offset="1" stop-color="${C.bg}"/>
		</radialGradient>
		<radialGradient id="shade" cx="0.4" cy="0.37" r="0.6">
			<stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.25"/>
		</radialGradient>
		<linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="${C.accent}"/><stop offset="0.5" stop-color="${C.accent2}"/><stop offset="1" stop-color="${C.accent}"/>
		</linearGradient>
		<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0.6" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
		</linearGradient>
		<mask id="gridMask"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
	</defs>
	<rect width="${W}" height="${H}" fill="${C.bg}"/>
	<g stroke="${C.text}" stroke-opacity="0.05" mask="url(#gridMask)">${grid}</g>
	<circle cx="${cx}" cy="${cy}" r="${R + 44}" fill="none" stroke="${C.border}" stroke-width="1.5" stroke-dasharray="6 6"/>
	<circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="url(#ring)"/>
	<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#ocean)"/>
	${circles}
	<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#shade)"/>
	<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="18" fill="none" stroke="${C.accent}" stroke-opacity="0.45" stroke-width="2"/>
	<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="7.5" fill="${C.accent}" stroke="${C.surface}" stroke-width="3"/>
</svg>`;
}

const pinSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${C.accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`;

/* ---------- Layout (satori element tree; no JSX needed) ---------- */
const el = (type, style, children) => ({ type, props: { style, children } });

// Text layer only (transparent); it is laid over the background SVG below, because satori
// paints absolutely positioned elements last, which would hide the text under the globe.
const tree = el('div', { width: W, height: H, display: 'flex', fontFamily: 'Manrope' }, [
	el(
		'div',
		{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 0 0 80px', width: 640, height: H },
		[
			el(
				'div',
				{ display: 'flex', flexDirection: 'column', fontFamily: 'Bricolage', fontWeight: 800, fontSize: 132, lineHeight: 0.92, letterSpacing: -6 },
				[el('span', { color: C.text }, 'Pedro'), el('span', { color: C.accent }, 'Parente')],
			),
			el('div', { marginTop: 36, fontFamily: 'Bricolage', fontWeight: 700, fontSize: 30, letterSpacing: -0.7, color: C.text }, 'Software Engineer · Full-Stack Developer'),
			el('div', { display: 'flex', alignItems: 'center', marginTop: 16, fontSize: 26, fontWeight: 600, color: C.muted }, [
				{ type: 'img', props: { src: svgUri(pinSvg), width: 26, height: 26, style: { marginRight: 10 } } },
				'Coimbra, Portugal',
			]),
			el('div', { marginTop: 56, fontSize: 22, fontWeight: 600, color: C.accent, letterSpacing: 0.5 }, 'pedroparente.com'),
		],
	),
]);

const svg = await satori(tree, {
	width: W,
	height: H,
	fonts: [
		{ name: 'Bricolage', data: font('@fontsource/bricolage-grotesque', 'bricolage-grotesque-latin-800-normal.woff'), weight: 800, style: 'normal' },
		{ name: 'Bricolage', data: font('@fontsource/bricolage-grotesque', 'bricolage-grotesque-latin-700-normal.woff'), weight: 700, style: 'normal' },
		{ name: 'Manrope', data: font('@fontsource/manrope', 'manrope-latin-600-normal.woff'), weight: 600, style: 'normal' },
	],
});
const composed = backgroundSvg().replace(/<\/svg>\s*$/, `${svg}</svg>`);
writeFileSync('public/og.png', new Resvg(composed, { fitTo: { mode: 'width', value: W } }).render().asPng());
console.log('✓ public/og.png');

/* ---------- Favicons from favicon.svg ---------- */
const favicon = readFileSync('public/favicon.svg', 'utf8');
const png = (size) => new Resvg(favicon, { fitTo: { mode: 'width', value: size } }).render().asPng();

writeFileSync('public/apple-touch-icon.png', png(180));
console.log('✓ public/apple-touch-icon.png');

// favicon.ico: a single 32×32 PNG wrapped in an ICO container (supported by all modern browsers).
const icoPng = png(32);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // image count
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // colour planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(icoPng.length, 14); // data size
header.writeUInt32LE(22, 18); // data offset
writeFileSync('public/favicon.ico', Buffer.concat([header, icoPng]));
console.log('✓ public/favicon.ico');
