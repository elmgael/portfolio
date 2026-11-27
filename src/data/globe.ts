// Build-time only: the browser receives just the flat [lon, lat, …] dot list.
import { home, sampleLand } from './land-dots.mjs';

// Computed once per build and shared by every page.
export const landDots: number[] = sampleLand();
export { home };
