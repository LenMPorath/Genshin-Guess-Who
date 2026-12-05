<script lang="ts">
	import CharacterTile from '../lib/CharacterTile.svelte';
	import { Accordion, AccordionItem, SlideToggle } from '@skeletonlabs/skeleton';

	interface Character {
		path: string;
		stars: number;
		game: Game;
		disabled: boolean;
	}

	interface Props {
		data: { characters: Character[] };
	}

	let { data }: Props = $props();

	const Game = {
		HonkaiStarRail: 'hsr',
		GenshinImpact: 'genshin'
	} as const;

	type Game = (typeof Game)[keyof typeof Game];

	let characters = $state<Character[]>([]);

	$effect.pre(() => {
		characters = data.characters.map((c) => ({ ...c }));
	});

	let fourStarsActive = $state(true);
	let fiveStarsActive = $state(true);
	let hsrActive = $state(false);
	let hideMarkedCharacters = $state(false);

	let undoStack = $state<{ path: string; previousState: boolean }[]>([]);

	let visibleCharacters = $derived(
		characters.filter((char) => {
			const starsFilter =
				(fourStarsActive && char.stars === 4) || (fiveStarsActive && char.stars === 5);
			const hsrFilter =
				(hsrActive && char.game === Game.HonkaiStarRail) ||
				(!hsrActive && char.game === Game.GenshinImpact);
			const hideFilter = hideMarkedCharacters ? !char.disabled : true;
			return starsFilter && hideFilter && hsrFilter;
		})
	);

	function resetCharacters() {
		characters = characters.map((c) => ({ ...c, disabled: false }));
		undoStack = [];
	}

	function undoLastAction() {
		if (undoStack.length === 0) return;
		const lastAction = undoStack[undoStack.length - 1];
		undoStack = undoStack.slice(0, -1);
		characters = characters.map((c) =>
			c.path === lastAction.path ? { ...c, disabled: lastAction.previousState } : c
		);
	}

	function toggleCharacterState(charPath: string) {
		const char = characters.find((c) => c.path === charPath);
		if (!char) return;

		undoStack = [...undoStack, { path: char.path, previousState: char.disabled }];
		characters = characters.map((c) => (c.path === charPath ? { ...c, disabled: !c.disabled } : c));
	}
</script>

<div class="flex flex-col items-center gap-4 p-2 sm:flex-row sm:justify-center">
	<div class="flex gap-4 justify-center w-full md:w-2/5">
		<Accordion class="card">
			<AccordionItem>
				<svelte:fragment slot="summary">
					<div data-cy="accordion-item-information" class="flex flex-row items-center">
						<p class="text-primary-900-50-token font-bold" data-cy="accordion-item-how-to-play">
							How to Play
						</p>
					</div>
				</svelte:fragment>
				<svelte:fragment slot="content">
					<div data-cy="accordion-item-how-to-play-content" class="space-y-3">
						<p class="text-primary-900-50-token">
							Each player selects a character from the available pool, keeping their choice a
							secret.
						</p>
						<p class="text-primary-900-50-token">
							Players then take turns asking yes-or-no questions (e.g., "Does your character have a
							hat?") to narrow down the possibilities.
						</p>
						<p class="text-primary-900-50-token">
							Based on the answers, eliminate characters that don't fit the description. The first
							player to correctly guess their opponent's character wins!
						</p>
					</div>
				</svelte:fragment>
			</AccordionItem>
			<hr class="hr" />
			<AccordionItem>
				<svelte:fragment slot="summary">
					<div data-cy="accordion-item-information" class="flex flex-row items-center">
						<p class="text-primary-900-50-token font-bold" data-cy="accordion-item-information">
							Information Regarding this Website
						</p>
					</div>
				</svelte:fragment>
				<svelte:fragment slot="content">
					<div data-cy="accordion-item-information-content" class="space-y-3">
						<p class="text-primary-900-50-token">
							"Genshin Guess Who" aka. "genshin-guess-who.com" is an independent, fan-created
							website and is not affiliated with or endorsed by HoYoverse.
						</p>
						<p class="text-primary-900-50-token">
							Genshin Impact and Honkai: Star Rail, along with all associated game content,
							character designs, images, and materials, are trademarks and copyrights owned by
							HoYoverse.
						</p>
						<p class="text-primary-900-50-token">
							All visuals, trademarks, and intellectual properties displayed on this website belong
							to their respective owners and are used here solely for non-commercial, entertainment,
							and informational purposes. The images on this website originated from prydwen.com and
							homdgcat.wiki.
						</p>
						<p class="text-primary-900-50-token">
							If you have any concerns regarding copyright or intellectual property, please contact
							me directly via Discord (shuryo).
						</p>
					</div>
				</svelte:fragment>
			</AccordionItem>
			<hr class="hr" />
			<AccordionItem>
				<svelte:fragment slot="summary">
					<div data-cy="accordion-item-information" class="flex flex-row items-center">
						<p class="text-primary-900-50-token font-bold">Currently Supported Game Versions</p>
						<p class="text-primary-900-50-token font-light text-sm ml-2">
							Last Updated: 04.12.2026
						</p>
					</div>
				</svelte:fragment>
				<svelte:fragment slot="content">
					<div data-cy="accordion-item-information-content" class="space-y-3 pl-4">
						<div class="flex flex-row space-x-1">
							<p class="text-primary-900-50-token font-bold">Genshin Impact</p>
							<p class="text-primary-900-50-token">- Version 7.2</p>
						</div>
						<div class="flex flex-row space-x-1">
							<p class="text-primary-900-50-token font-bold">Honkai: Star Rail</p>
							<p class="text-primary-900-50-token">- Version 4.7</p>
						</div>
					</div>
				</svelte:fragment>
			</AccordionItem>
		</Accordion>
	</div>
</div>

<div class="flex flex-col items-center gap-4 p-2 sm:flex-row sm:justify-center">
	<div class="flex gap-4 justify-center">
		<SlideToggle
			name="four-stars"
			data-cy="toggle-four-stars"
			bind:checked={fourStarsActive}
			active="bg-[#B180BA]"
			background="bg-[#645D87]"
		>
			Four Stars
		</SlideToggle>
		<SlideToggle
			name="five-stars"
			data-cy="toggle-five-stars"
			bind:checked={fiveStarsActive}
			active="bg-[#C77E2C]"
			background="bg-[#936234]"
		>
			Five Stars
		</SlideToggle>
	</div>

	<div class="flex gap-4 justify-center">
		<SlideToggle
			name="hide-marked"
			data-cy="toggle-hide-chars"
			bind:checked={hideMarkedCharacters}
			active="bg-[#4CAF50]"
			background="bg-[#388E3C]"
		>
			Hide marked Characters
		</SlideToggle>
	</div>

	<div class="flex gap-4 justify-center">
		<SlideToggle
			name="hsr-active"
			data-cy="toggle-hsr-chars"
			bind:checked={hsrActive}
			active="bg-[#4d4dff]"
			background="bg-[#3535b1]"
			onchange={() => {
				resetCharacters();
			}}
		>
			Use Honkai Star Rail Characters
		</SlideToggle>
	</div>

	<div class="flex gap-4 justify-center">
		<button
			class="btn variant-soft-secondary rounded-full w-1/2 sm:w-auto sm:mt-0"
			data-cy="button-reset"
			onclick={resetCharacters}
		>
			Reset Characters
		</button>
		<button
			class="btn variant-soft-error rounded-full w-1/2 sm:w-auto sm:mt-0"
			data-cy="button-undo"
			onclick={undoLastAction}
		>
			Undo
		</button>
	</div>
</div>

<div class="flex flex-wrap gap-3 p-2 justify-center">
	{#if visibleCharacters.length > 0}
		{#each visibleCharacters as char (char.path)}
			<CharacterTile
				charIconPath={char.path}
				disabled={char.disabled}
				onToggle={toggleCharacterState}
			/>
		{/each}
	{:else}
		<p class="col-span-full text-center text-primary-700-200-token">No characters available.</p>
	{/if}
</div>
