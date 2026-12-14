// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import compress from 'vite-plugin-compression';
import ecosystem from './src/data/ai-ecosystem.json' with { type: 'json' };

const skillSlugs = new Set(ecosystem.skills.map(({ slug }) => slug));
// Astro deletes its server .mjs chunks after prerendering, but not compressed copies.
const staticCompressionFilter = /\.(js|json|css|html)$/i;

/** @param {string} url */
function isIndexable(url) {
	const [, section, slug] = new URL(url).pathname.split('/');
	return section !== 'prompts' && (section !== 'ai-skills' || !slug || skillSlugs.has(slug));
}

export default defineConfig({
	site: "https://ehsan-pourhadi.com/",
	base: "",
	vite: {
		plugins: [
			tailwindcss(),
			compress({ ext: '.br', algorithm: 'brotliCompress', filter: staticCompressionFilter }),
			compress({ ext: '.gz', algorithm: 'gzip', filter: staticCompressionFilter }),
		],
		ssr: {
			noExternal: ["gsap"],
		},
	},
	integrations: [react(), mdx(), sitemap({ filter: isIndexable })],
});
