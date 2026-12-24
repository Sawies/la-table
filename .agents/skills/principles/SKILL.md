---
name: principles
description: Decides where a piece of code goes and settles architecture doubts. On "where do I put this", "which slot", "which group", "component or screen", "store or not", "can I import this", an import refused by the test, two rules that contradict, a wish for an abstraction or a dependency, or adding a new game.
---

# Place the code and settle doubts

The law is in `AGENTS.md`. Here: the procedure.

## 1. Find the slot in five questions, in order

1. Is it a **name written outside the code** (a `localStorage` key, an address)? → `00_meta`.
2. Does it **touch React** (JSX, a hook)? Yes → `05_components` (stateless: props in, JSX out) or `07_screens` (reads a store, keeps state or runs an effect). No → next.
3. Does it **keep a state that lives between two renders** and that several screens read? → `06_stores`.
4. Does it **make an effect** (randomness, clock, storage, vibration, network, canvas)? → `04_functions_external`. Otherwise it computes → `03_functions_pure`.
5. A **constant written in code** → `02_constants`. A **type** → `01_types`.

Then the top-level folder: specific to one game (its words, rules, dealing) → `01_game_<game>`; useful to more than one game → `00_shared`; the list of games, the choice of screen, the mounting → `99_app`.

## 1 bis. Add a game

1. `src/01_game_<game>/01_types/textsOf<Game>.ts`: the interface of its texts, extending `TextsOfGame` (so it has a `name`, a `description`, a `goal`, `steps` and `endings`, written as `AGENTS.md` asks), or `TextsOfGameOfRoles` when it deals roles (it adds `roles`); `steps` lists the names of its steps.
2. `src/01_game_<game>/02_constants/`: `texts/<language>.json` and `words/<language>.json`, one file per language (the word list is native, not translated); `textsOf<Game>.ts` and `wordsOf<Game>.ts` gather them into `Record<Language, …>`; `rulesOf<Game>.ts` keeps its durations and numbers.
3. `src/01_game_<game>/03_functions_pure/roundOf<Game>.ts`: receives the count of players, the language and the randomness, reads `TEXTS_OF_<GAME>[language]`, returns a `Round` (cards shuffled by `shuffle`, each with its `mission`, the `steps` to show during the round, picked by name from the texts, roles in play, order of the players). `rolesInPlayOf<Game>.ts` beside it gives the roles to explain for the chosen options, and `maximumsOfOptionsOf<Game>.ts` the highest counts a table allows, when a choice needs more players. A test beside each, with a fixed randomness (`() => 0.5`).
4. One entry in `src/99_app/02_constants/gamesOfTable.ts`: its `id`, `kind`, `emoji`, `accentHue` (0 to 360, the color of the whole app during this game), its texts, and its `rolesInPlay` and `dealRound` (kind `roles`: the screens of `00_shared` show panels, rules, roles, vote; a play of its own after the cards goes in `ENDS_OF_GAMES` of `App.tsx`, see `01_game_undercover`) or its `startPlay` (kind `play`: the game has its own store in `06_stores` and its own screen in `07_screens`, registered in `SCREENS_OF_PLAY` of `App.tsx`; see `01_game_flags`; a screen with several steps is one file per step: `ScreenOf<Game>` picks, `ScreenTo…` acts, `ScreenOf…` shows a result, see `01_game_rumor`), or nothing more (kind `without_phone`: only its rules are shown, in the bonus zone; see `01_game_kems`).
5. Does a game need a screen of its own? First check that a component of `00_shared/05_components` is not enough; otherwise, its `05` and `07` slots in its folder.

## 2. Check the import before writing it

A group reads smaller groups; a slot reads smaller slots and itself (`AGENTS.md`, "The strict DAG"). A refused import means: the code is in the wrong place, or the datum must travel through a store or props.

## 3. Find the owner of the datum

One question: who already owns this information? Then: do not copy it (read it from its store or receive it as props); do not change it from outside (call the store action); do not store what can be deduced (the count of players is the length of the list).

## 4. Settle a conflict

Priority: understanding (1) > map (2) > owner (3). Write three lines to the author:

```
Tension: <rule A> against <rule B>, on <the exact point>.
Options: (a) <pure option> — cost: … (b) <readable option> — debt: …
I recommend (x) because <one sentence>.
```

## 5. The refusals

Say no, with the reason and a better option, to: an abstraction, a generic or a configuration option added for a reading nuisance (the right fix is a rename or a split); a catch-all store; a `utils`, `helpers`, `common` or `components` folder outside its slot; a game importing another game; a new dependency.

## 6. The doubt remains

1. Say the file name out loud: does a child understand what it holds? If not, the name is the problem.
2. Look for the twin: does the same role already exist in another game? Then it gets the same slot and the same name.
3. Otherwise, ask the author **one** closed question. Never guess.

## Verify

`bun run verify`. `src/architecture.test.ts` proves the placement is legal, `src/translations.test.ts` that every language is complete.
