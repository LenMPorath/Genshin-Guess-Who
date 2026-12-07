<script lang="ts">
	import PatchNotesDialog from '#lib/PatchNotesDialog.svelte';
	import PrivacyPolicyDialog from '#lib/PrivacyPolicyDialog.svelte';
	import '../app.css';
	import { AppBar, Dialog, Portal, Switch } from '@skeletonlabs/skeleton-svelte';
	import { onMount } from 'svelte';

	interface Props {
		children?: import('svelte').Snippet;
	}

	const animBackdrop =
		'transition transition-discrete opacity-0 starting:data-[state=open]:opacity-0 data-[state=open]:opacity-100';
	const animContent =
		'transition transition-discrete opacity-0 translate-y-4 starting:data-[state=open]:opacity-0 starting:data-[state=open]:translate-y-4 data-[state=open]:opacity-100 data-[state=open]:translate-y-0';

	let { children }: Props = $props();

	let darkMode = $state(false);

	function applyMode(mode: 'light' | 'dark') {
		document.documentElement.setAttribute('data-mode', mode);
		document.documentElement.classList.toggle('dark', mode === 'dark');
		localStorage.setItem('mode', mode);
		darkMode = mode === 'dark';
	}

	onMount(() => {
		const mode = (localStorage.getItem('mode') as 'light' | 'dark') || 'light';
		applyMode(mode);
	});

	function onModeChange(details: { checked: boolean }) {
		applyMode(details.checked ? 'dark' : 'light');
	}
</script>

<div class="flex min-h-screen flex-col">
	<AppBar>
		<AppBar.Toolbar class="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-2">
			<AppBar.Lead>
				<div class="flex flex-col items-baseline sm:flex-row sm:space-x-2">
					<div class="flex flex-row items-baseline space-x-1 sm:-space-x-2">
						<strong data-cy="text-headline" class="text-xl uppercase sm:mr-3">
							Genshin Guess Who
						</strong>

						<!-- Patch Notes Dialog -->
						<PatchNotesDialog />
					</div>
					<p data-cy="text-sub-headline" class="text-sm uppercase">Made by Len</p>
				</div>
			</AppBar.Lead>

			<AppBar.Trail class="flex items-center gap-3">
				<PrivacyPolicyDialog />

				<Switch checked={darkMode} onCheckedChange={onModeChange}>
					<Switch.Control class="bg-surface-300-700 data-[state=checked]:bg-primary-500">
						<Switch.Thumb />
					</Switch.Control>
					<Switch.HiddenInput />
				</Switch>
			</AppBar.Trail>
		</AppBar.Toolbar>
	</AppBar>

	<main class="flex-1 overflow-auto">
		{@render children?.()}
	</main>
</div>
