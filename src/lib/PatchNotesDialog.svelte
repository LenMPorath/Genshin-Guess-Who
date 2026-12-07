<script lang="ts">
	import { Dialog, Portal } from '@skeletonlabs/skeleton-svelte';
	import { dialogAnimBackdrop, dialogAnimContent } from './animations';
</script>

<Dialog>
	<Dialog.Trigger class="text cursor-pointer" data-cy="text-headline-version">
		v2.0.0
	</Dialog.Trigger>
	<Portal>
		<Dialog.Backdrop class="fixed inset-0 z-50 bg-surface-50-950/50 {dialogAnimBackdrop}" />
		<Dialog.Positioner class="fixed inset-0 z-50 flex items-center justify-center p-4">
			<Dialog.Content
				class="card max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto bg-surface-100-900 p-6 shadow-xl {dialogAnimContent}"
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
						Added a new drawer in the accordion for additional information regarding the currently
						supported game versions
					</p>
					<h3 class="font-semibold">1.2.0b</h3>
					<p>Added missing March 7th (Hunt), Changed some styling</p>
					<h3 class="font-semibold">1.2.0a</h3>
					<p>
						Removed a bug, where upon switching between Genshin and HSR mode, already selected Tiles
						won't be reset
					</p>
					<h3 class="font-semibold">1.2.0</h3>
					<p>Added HSR Characters up to 3.1</p>
					<h3 class="font-semibold">1.1.0a</h3>
					<p>Aesthetic Changes</p>
					<h3 class="font-semibold">1.1.0</h3>
					<p>Added an Accordion Drawer on top of the page for game rules and more information</p>
					<h3 class="font-semibold">1.0.0</h3>
					<p>Base Release</p>
				</div>
			</Dialog.Content>
		</Dialog.Positioner>
	</Portal>
</Dialog>
