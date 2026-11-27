// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://pedroparente.com',
	i18n: {
		defaultLocale: 'en',
		locales: ['en', 'pt'],
		routing: { prefixDefaultLocale: false },
	},
});
