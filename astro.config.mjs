// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { guias } from './src/data/guias.ts';

// https://astro.build/config
export default defineConfig({
	site: 'https://calculatupintura.com',
	integrations: [
		sitemap({
			filter: (page) => !page.includes('/widget/'),
			serialize(item) {
				const g = guias.find((x) => item.url.endsWith(`/guias/${x.slug}/`));
				if (g) item.lastmod = new Date(g.mod ?? '2026-12-02').toISOString();
				return item;
			},
		}),
	],
	build: {
		inlineStylesheets: "always",
	},
});
