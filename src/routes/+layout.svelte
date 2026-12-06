<script lang="ts">
	import '../app.css';
	import { AppBar, Dialog, Portal, Switch } from '@skeletonlabs/skeleton-svelte';

	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();

	// Dark mode (Skeleton-Cookbook-Pattern)
	let darkMode = $state(false);

	$effect(() => {
		const mode = localStorage.getItem('mode') || 'light';
		darkMode = mode === 'dark';
		document.documentElement.setAttribute('data-mode', mode);
	});

	function onModeChange(details: { checked: boolean }) {
		const mode = details.checked ? 'dark' : 'light';
		document.documentElement.setAttribute('data-mode', mode);
		localStorage.setItem('mode', mode);
		darkMode = details.checked;
	}
</script>

<svelte:head>
	<script>
		const mode = localStorage.getItem('mode') || 'light';
		document.documentElement.setAttribute('data-mode', mode);
	</script>
</svelte:head>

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
						<Dialog>
							<Dialog.Trigger
								class="text cursor-pointer"
								data-cy="text-headline-version"
							>
								v2.0.0
							</Dialog.Trigger>
							<Portal>
								<Dialog.Backdrop class="fixed inset-0 z-50 bg-surface-50-950/50" />
								<Dialog.Positioner
									class="fixed inset-0 z-50 flex items-center justify-center p-4"
								>
									<Dialog.Content
										class="card max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto bg-surface-100-900 p-6 shadow-xl"
										data-cy="modal-privacy"
									>
										<header class="flex items-center justify-between">
											<Dialog.Title class="text-xl font-bold">Patch Notes</Dialog.Title>
											<Dialog.CloseTrigger class="btn preset-tonal" data-cy="button-modal-privacy-close">
												× Close
											</Dialog.CloseTrigger>
										</header>
										<div class="space-y-2 text-sm">
											<p class="opacity-70">Last updated: Dec 07th, 2026</p>
											<h3 class="font-semibold">2.0.0</h3>
											<p>Upgraded Svelte and SkeletonUI Version</p>
											<p>Added Genshin characters up to Version 7.2</p>
											<p>Added HSR characters up to Version 4.7</p>
											<p>Replaced Genshin Images with more dynamic looking Images</p>
											<h3 class="font-semibold">1.4.0</h3>
											<p>Added Genshin Impact 5.8 and 6.0 characters</p>
											<p>Added HSR 3.2, 3.3, 3.4, 3.5, 3.6 characters</p>
											<p>Updated all HSR Icons</p>
											<p>Improved Light/Dark-Mode</p>
											<p>Added Patch Notes</p>
											<h3 class="font-semibold">1.3.0</h3>
											<p>Added Genshin Impact 5.6 and 5.7 characters</p>
											<p>
												Added a new drawer in the accordion for additional information regarding
												the currently supported game versions
											</p>
											<h3 class="font-semibold">1.2.0b</h3>
											<p>Added missing March 7th (Hunt), Changed some styling</p>
											<h3 class="font-semibold">1.2.0a</h3>
											<p>
												Removed a bug, where upon switching between Genshin and HSR mode, already
												selected Tiles won't be reset
											</p>
											<h3 class="font-semibold">1.2.0</h3>
											<p>Added HSR Characters up to 3.1</p>
											<h3 class="font-semibold">1.1.0a</h3>
											<p>Aesthetic Changes</p>
											<h3 class="font-semibold">1.1.0</h3>
											<p>
												Added an Accordion Drawer on top of the page for game rules and more
												information
											</p>
											<h3 class="font-semibold">1.0.0</h3>
											<p>Base Release</p>
										</div>
									</Dialog.Content>
								</Dialog.Positioner>
							</Portal>
						</Dialog>
					</div>
					<p data-cy="text-sub-headline" class="text-sm uppercase">Made by Len</p>
				</div>
			</AppBar.Lead>

			<AppBar.Trail class="flex items-center gap-3">
				<!-- Privacy Dialog -->
				<Dialog>
					<Dialog.Trigger class="cursor-pointer text-xs sm:text-sm" data-cy="button-privacy-policy">
						Privacy Policy
					</Dialog.Trigger>
					<Portal>
						<Dialog.Backdrop class="fixed inset-0 z-50 bg-surface-50-950/50" />
						<Dialog.Positioner class="fixed inset-0 z-50 flex items-center justify-center p-4">
							<Dialog.Content
								class="card max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto bg-surface-100-900 p-6 shadow-xl"
								data-cy="modal-privacy"
							>
								<header class="flex items-center justify-between">
									<Dialog.Title class="text-xl font-bold">Privacy Policy</Dialog.Title>
									<Dialog.CloseTrigger class="btn preset-tonal" data-cy="button-modal-privacy-close">
										× Close
									</Dialog.CloseTrigger>
								</header>
								<div class="space-y-3 text-sm">
									<p class="opacity-70">Last updated: Jan 22nd, 2025</p>
									<h3 class="font-semibold">No Data Collection</h3>
									<p>
										This application does not collect personal data. No cookies or analytics tools
										are used to track user behavior.
									</p>
									<h3 class="font-semibold">External Links</h3>
									<p>
										Links to external websites may be included. Please refer to their privacy
										policies as we are not responsible for their practices.
									</p>
									<h3 class="font-semibold">Server Logging</h3>
									<p>
										Server logs may record IP addresses and timestamps for security purposes but are
										not used to identify individuals.
									</p>
									<h3 class="font-semibold">Changes to This Policy</h3>
									<p>
										This privacy policy may be updated. The latest version will always be published
										on this page.
									</p>
								</div>
							</Dialog.Content>
						</Dialog.Positioner>
					</Portal>
				</Dialog>

				<Switch checked={darkMode} onCheckedChange={onModeChange}>
					<Switch.Control>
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