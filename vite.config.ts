import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
	plugins: [
		sveltekit({
			extensions: ['.svelte'],
			preprocess: [vitePreprocess()],
			adapter: adapter({ out: 'build' }),
			paths: {
				origin: 'https://genshin-guess-who.com'
			}
		}),
	],
	build: {
		cssMinify: 'esbuild'
	},
	resolve: { alias: { $src: path.resolve('./src') } },
	css: {
		postcss: path.resolve(import.meta.dirname, 'postcss.config.cjs')
	}
});
