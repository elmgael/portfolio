// Samples the world's land masses into an even grid of dots.
// Plain JS (no TS, no JSON import) so both Astro and the Node scripts in /scripts can use it.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { geoContains } from 'd3-geo';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);

/** Coimbra, Portugal. */
export const home = { lon: -8.41, lat: 40.2 };

/**
 * @param {number} step degrees between dots
 * @returns {number[]} flat [lon, lat, lon, lat, …]
 */
export function sampleLand(step = 1.8) {
	const topo = JSON.parse(readFileSync(require.resolve('world-atlas/land-110m.json'), 'utf8'));
	const land = feature(topo, topo.objects.land);
	const dots = [];
	for (let lat = -56; lat <= 80; lat += step) {
		// Widen longitude spacing towards the poles so dots stay evenly spread on the sphere.
		const lonStep = step / Math.cos((lat * Math.PI) / 180);
		for (let lon = -180; lon < 180; lon += lonStep) {
			if (geoContains(land, [lon, lat])) dots.push(Math.round(lon * 10) / 10, Math.round(lat * 10) / 10);
		}
	}
	return dots;
}
