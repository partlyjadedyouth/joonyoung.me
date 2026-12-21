import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import type { PreprocessorGroup } from 'svelte/compiler';
import { defineConfig } from 'vite';
import { remarkAssetUrls } from './src/lib/utils/remark-asset-urls.js';
import { remarkLinkTargets } from './src/lib/utils/remark-link-targets.js';

// SvelteKit 3 no longer reads svelte.config.js: project configuration that used to
// live there (and under its `kit` key) is passed to the sveltekit() plugin instead.
export default defineConfig({
	plugins: [
		sveltekit({
			preprocess: [
				// mdsvex 0.11 types its markup preprocessor with a required `filename`, while
				// Svelte 5's PreprocessorGroup marks it optional; the runtime shape is the same.
				mdsvex({
					extensions: ['.md'],
					remarkPlugins: [remarkAssetUrls, remarkLinkTargets]
				}) as PreprocessorGroup,
				vitePreprocess()
			],
			extensions: ['.svelte', '.md'],
			adapter: adapter()
		})
	]
});
