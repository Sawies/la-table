# La Table — user manual
A web app to run secret-role party games on one phone passed from hand to hand: pick the game and the players, each person sees their role in secret, then the timer paces the phases. The code rules are in `AGENTS.md`.

## 1. What the machine needs (once)
| Tool | Why | Command |
|---|---|---|
| `bun` | installs, runs, formats, tests and builds the app | `brew install bun` |

Then, in the project folder:
```
bun install
```

## 2. Run the app
```
bun run dev
```
- Opens `http://localhost:50003`. Every save reloads the page.
- On a phone, same Wi-Fi: `bun run dev-phone`, then the computer's address instead of `localhost` (`ipconfig getifaddr en0` gives it).
- `bun run build` writes the site, ready to publish, in `dist/`.

## 3. Use the app
- **Games panel**: tap a game (the whole app takes its color) and the app moves to the Table panel.
- **Table panel**: the short rules of the game, then the players, at least 4 for the role games and 2 for Flags (an empty name becomes "Player N", "Joueur N" in French), then "Start the round". Names stay for the next round.
- **Settings**: the gear at the top right opens the language (English or Français) and the background (particles, worms, rain, water, space, leaves, swell or none). The choices are saved (language, background, game, players), and so are the words and flags already dealt: they come back only once the whole list is used.
- **Swipe** left and right, or tap the bottom bar, to move between the two panels.
- **Pass the phone**: the app names the next player; they tap "See my role", read it in secret, then "Hide and pass it on".
- **End of round**: the summary, the order of play, the timer (start, pause, resume, restart; it chains the phases alone), then "New round".
- **The games**:
  - **Insider**: a game master and an insider know the secret word, the others are citizens. Timer: 5 min of questions.
  - **Fake Artist (with Undercover)**: everyone sees the theme; artists have the word, the undercover a close word, the fake artist nothing. Timer: two drawing rounds (20 s per player), then 1 min of debate.
  - **Linq**: two spies share a word, the others hold a neutral card. No timer.
  - **Flags**: no roles and no passing: the phone stays on the table. A flag appears, everyone shouts the country; a letter shows every 10 seconds, with a bar to see it coming, so a find is worth 3, 2 or 1 point. Tap the name of whoever found it. Best score after 10 flags wins.
- **Change the words**: one JSON file per game and per language, each language with its own list: `src/01_game_insider/02_constants/words/english.json`, `src/01_game_fake_artist/02_constants/themes/english.json`, `src/01_game_linq/02_constants/words/english.json` (and `french.json` beside). Flags: the names in `src/01_game_flags/02_constants/countries/`, the drawings in `src/01_game_flags/02_constants/flags.ts` (one short line per flag).
- **Change a text**: screen texts in `src/00_shared/02_constants/texts/<language>.json`, a game's texts (name, description, rules) in its own `texts/<language>.json`. `{count}`, `{theme}`… are replaced by the real value.
- **Add a language**: the recipe is in `AGENTS.md`, section "Languages".

## 4. The folder
```
la-table/
├── AGENTS.md          the law of the code, for every AI
├── LICENSE            all rights reserved
├── README.md          this manual
├── .agents/skills/    the AI recipes (.claude/skills points there)
├── .claude/           Claude Code permissions, commits without AI signature
├── package.json       dependencies and commands
├── bunfig.toml        exact versions, 3-day minimum age, formatter settings
├── tsconfig.json      strict TypeScript, the @/ alias to src/
└── src/
    ├── 00_shared/     the toolbox, its 8 slots always there
    ├── 01_game_*/     one folder per game: its words, texts, rules, role dealing
    └── 99_app/        the assembly: the list of games, the screen shown
```
- Folders are in `snake_case`. Each group is cut into numbered slots, from `00_meta` to `07_screens`: a bigger number uses the smaller ones, never the reverse. Details are in `AGENTS.md`.
- **Add a game**: a folder `src/01_game_<game>/` with its texts (name, description, rules) and words, one JSON per language, and its dealing function (a game with roles) or its own screen and store (a game played on screen, like Flags), then one entry in `src/99_app/02_constants/gamesOfTable.ts`.
- **Add a background**: its name in `NameOfAnimatedBackground`, its emoji in `EMOJIS_OF_BACKGROUNDS` and its name in `NAMES_OF_BACKGROUNDS`, its label in both `texts/*.json`, its function `makeDrawingOf<Name>` in `src/00_shared/04_functions_external/` (its logic in `03_functions_pure`, with a test), and one line in `src/99_app/02_constants/makersOfBackgrounds.ts`.

## 5. Verify
```
bun run verify
```
- Checks types, format (fixed by `bun fmt`) and tests: every language complete, each game's dealing, the timer, a full round, and the architecture (each file in its slot, each import to a smaller number, no short name, no file over 300 lines).
