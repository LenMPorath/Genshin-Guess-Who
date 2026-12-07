import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			extensions: ['.svelte'],
			preprocess: [vitePreprocess()],
			adapter: adapter({ out: 'build' }),
			paths: {
				origin: 'https://genshin-guess-who.com'
			}
		})
	],
	build: {
		cssMinify: 'esbuild'
	}
});
