<script>
	import { Dialog, Portal } from '@skeletonlabs/skeleton-svelte';
	import { dialogAnimBackdrop, dialogAnimContent } from './animations';
</script>

<Dialog>
	<Dialog.Trigger class="cursor-pointer text-xs sm:text-sm" data-cy="button-privacy-policy">
		Privacy Policy
	</Dialog.Trigger>
	<Portal>
		<Dialog.Backdrop class="fixed inset-0 z-50 bg-surface-50-950/50 {dialogAnimBackdrop}" />
		<Dialog.Positioner class="fixed inset-0 z-50 flex items-center justify-center p-4">
			<Dialog.Content
				class="card max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto bg-surface-100-900 p-6 shadow-xl {dialogAnimContent}"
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
						This application does not collect personal data. No cookies or analytics tools are used
						to track user behavior.
					</p>
					<h3 class="font-semibold">External Links</h3>
					<p>
						Links to external websites may be included. Please refer to their privacy policies as we
						are not responsible for their practices.
					</p>
					<h3 class="font-semibold">Server Logging</h3>
					<p>
						Server logs may record IP addresses and timestamps for security purposes but are not
						used to identify individuals.
					</p>
					<h3 class="font-semibold">Changes to This Policy</h3>
					<p>
						This privacy policy may be updated. The latest version will always be published on this
						page.
					</p>
				</div>
			</Dialog.Content>
		</Dialog.Positioner>
	</Portal>
</Dialog>
