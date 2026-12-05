<script lang="ts">
	interface Props {
		charIconPath: string;
		disabled?: boolean;
		onToggle: (charPath: string) => void;
	}

	let { charIconPath, disabled = false, onToggle }: Props = $props();

	let charName = $derived(formatCharacterName(charIconPath));

	function formatCharacterName(path: string): string {
		const fileName = path.split('/').pop();
		if (!fileName) throw new Error('Invalid path');

		let name = fileName.replace('.webp', '');

		name = name.replace(/\(([^)]+)\)/g, (_, p1: string) => {
			return `(${p1
				.split(' ')
				.map((word: string) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
				.join(' ')})`;
		});

		return name
			.split('_')
			.map((word: string) => {
				if (word.includes('(')) {
					return word.replace(/\(([^)]+)\)/, (_, p1: string) => {
						return `(${p1
							.split(' ')
							.map((word: string) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
							.join(' ')})`;
					});
				}
				return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
			})
			.join(' ');
	}

	function disableRightClick(event: MouseEvent) {
		event.preventDefault();
	}
</script>

<button
	class="sm:w-[15%] md:w-[10%] lg:w-[6%] w-[17%] sm:h-auto bg-primary-200-700-token shadow-md rounded-lg flex flex-col items-center sm:p-3 p-1 space-y-2
    border border-primary-100-800-token hover:shadow-lg transition-all duration-200
    cursor-pointer relative box-border"
	class:opacity-50={disabled}
	onclick={() => onToggle(charIconPath)}
	oncontextmenu={disableRightClick}
	data-cy="char-tile"
>
	<div
		class="w-[100%] bg-primary-50-900-token rounded-full overflow-hidden border border-primary-100-800-token"
	>
		<img
			src={charIconPath}
			alt={charName}
			data-cy="char-tile-image"
			class="object-cover w-full h-full"
		/>
	</div>

	<p
		class="text-center sm:text-sm text-[clamp(0.3rem,3vw,0.52rem)] break-words sm:font-sans font-semibold leading-tight text-on-primary-token"
		data-cy="char-tile-name"
	>
		{charName}
	</p>

	{#if disabled}
		<div class="absolute bg-opacity-50 rounded-lg flex items-center justify-center">
			<img src="/cross.webp" alt="" class="object-cover w-2/3 h-full" />
		</div>
	{/if}
</button>
