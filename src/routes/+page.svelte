<script lang="ts">
	import CharacterTile from '#lib/CharacterTile.svelte';
	import { Accordion, Switch } from '@skeletonlabs/skeleton-svelte';
	import { slide } from 'svelte/transition';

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
		<Accordion class="card w-full p-4" multiple collapsible>
			<Accordion.Item value="how-to-play">
				<h3>
					<Accordion.ItemTrigger
						class="flex w-full items-center justify-between font-bold"
						data-cy="accordion-item-how-to-play"
					>
						How to Play
					</Accordion.ItemTrigger>
				</h3>
				<Accordion.ItemContent>
					{#snippet element(attributes)}
						{#if !attributes.hidden}
							<div {...attributes} transition:slide={{ duration: 150 }}>
								<div class="space-y-3 pt-2" data-cy="accordion-item-how-to-play-content">
									<p>
										Each player selects a character from the available pool, keeping their choice a
										secret.
									</p>
									<p>
										Players then take turns asking yes-or-no questions (e.g., "Does your character
										have a hat?") to narrow down the possibilities.
									</p>
									<p>
										Based on the answers, eliminate characters that don't fit the description. The
										first player to correctly guess their opponent's character wins!
									</p>
								</div>
							</div>
						{/if}
					{/snippet}
				</Accordion.ItemContent>
			</Accordion.Item>

			<hr class="hr my-2" />

			<Accordion.Item value="information">
				<h3>
					<Accordion.ItemTrigger
						class="flex w-full items-center justify-between font-bold"
						data-cy="accordion-item-information"
					>
						Information Regarding this Website
					</Accordion.ItemTrigger>
				</h3>
				<Accordion.ItemContent
					>{#snippet element(attributes)}
						{#if !attributes.hidden}
							<div {...attributes} transition:slide={{ duration: 150 }}>
								<div class="space-y-3 pt-2" data-cy="accordion-item-information-content">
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
										All visuals, trademarks, and intellectual properties displayed on this website
										belong to their respective owners and are used here solely for non-commercial,
										entertainment, and informational purposes. The images on this website originated
										from prydwen.com and homdgcat.wiki.
									</p>
									<p class="text-primary-900-50-token">
										If you have any concerns regarding copyright or intellectual property, please
										contact me directly via Discord (shuryo).
									</p>
								</div>
							</div>
						{/if}
					{/snippet}
				</Accordion.ItemContent>
			</Accordion.Item>

			<hr class="hr my-2" />

			<Accordion.Item value="versions">
				<h3>
					<Accordion.ItemTrigger class="flex w-full items-center justify-between font-bold">
						Currently Supported Game Versions
					</Accordion.ItemTrigger>
				</h3>
				<Accordion.ItemContent
					>{#snippet element(attributes)}
						{#if !attributes.hidden}
							<div {...attributes} transition:slide={{ duration: 150 }}>
								<div class="space-y-3 pt-2 pl-4" data-cy="accordion-item-information-content">
									<div class="flex flex-row space-x-1">
										<p class="font-bold">Genshin Impact</p>
										<p>- Version 7.2</p>
									</div>
									<div class="flex flex-row space-x-1">
										<p class="font-bold">Honkai: Star Rail</p>
										<p>- Version 4.7</p>
									</div>
								</div>
							</div>
						{/if}
					{/snippet}
				</Accordion.ItemContent>
			</Accordion.Item>
		</Accordion>
	</div>
</div>

<div class="flex flex-col items-center gap-4 p-2 sm:flex-row sm:justify-center">
	<div class="flex gap-4 justify-center">
		<Switch
			name="four-stars"
			checked={fourStarsActive}
			onCheckedChange={(d) => (fourStarsActive = d.checked)}
		>
			<Switch.Control class="data-[state=checked]:bg-[#B180BA] bg-[#645D87]">
				<Switch.Thumb />
			</Switch.Control>
			<Switch.Label>Four Stars</Switch.Label>
			<Switch.HiddenInput />
		</Switch><Switch
			name="five-stars"
			checked={fiveStarsActive}
			onCheckedChange={(d) => (fiveStarsActive = d.checked)}
		>
			<Switch.Control class="data-[state=checked]:bg-[#C77E2C] bg-[#936234]">
				<Switch.Thumb />
			</Switch.Control>
			<Switch.Label>Five Stars</Switch.Label>
			<Switch.HiddenInput />
		</Switch>
	</div>

	<div class="flex gap-4 justify-center">
		<Switch
			checked={hideMarkedCharacters}
			onCheckedChange={(d) => {
				hideMarkedCharacters = d.checked;
			}}
		>
			<Switch.Control class="data-[state=checked]:bg-[#4CAF50] bg-[#388E3C]">
				<Switch.Thumb />
			</Switch.Control>
			<Switch.Label class="ms-2 text-sm">Hide marked Characters</Switch.Label>
			<Switch.HiddenInput />
		</Switch>

		<Switch
			checked={hsrActive}
			onCheckedChange={(d) => {
				hsrActive = d.checked;
				resetCharacters();
			}}
		>
			<Switch.Control class="data-[state=checked]:bg-[#4d4dff] bg-[#3535b1]">
				<Switch.Thumb />
			</Switch.Control>
			<Switch.Label class="ms-2 text-sm">Use Honkai Star Rail Characters</Switch.Label>
			<Switch.HiddenInput />
		</Switch>
	</div>

	<div class="flex gap-4 justify-center">
		<button
			class="btn preset-tonal-secondary rounded-full"
			data-cy="button-reset"
			onclick={resetCharacters}
		>
			Reset Characters
		</button>
		<button
			class="btn preset-tonal-error rounded-full"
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
		<p class="col-span-full text-center text-primary-800-200">No characters available.</p>
	{/if}
</div>
