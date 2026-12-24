# Game Night
A web app to run secret-role party games around a table, on one phone passed from hand to hand: pick the game and the players, each person sees their role in secret, then the screen says what to do now. Bun, React 19, strict TypeScript, zustand.

This file is the law, the skills are the recipes, the code is the truth. It applies to every AI: Claude Code, opencode and the others read it on their own.

- **Answers in French, short, readable in a CLI**: verdict first, then a few bullets. No preamble, no recap. One firm recommendation, never a catalogue. Details only when the author asks. A message ends with at most two blocks, always in this order, always at the very end, each starting with its title line alone: `👀 À VÉRIFIER PAR TOI` (one numbered bullet per thing to check: where to tap, what must appear) then `❓ À TRANCHER` (one numbered bullet per question, one simple sentence, options in parentheses, my recommendation first). Never a check or a question in the middle of the text. Nothing to check or decide: no block. The rest of the message: one line per fact, a leading emoji for the state (✅ done, 🔄 running, ⏳ next, ⚠️ problem), keywords in bold, no wide table, no paragraph over two lines.
- **Everything written in the repo is English**: code, folders, names, tests, every `.md`, every commit message. Only the text shown to players speaks other languages.
- **Plain words everywhere**: minimal, simple, short, clear.

## How to think here
- **Order is the feature.** A clear tree is not comfort: it keeps the project alive. Any disorder, even small (a vague name, an asymmetry, a forced slot, a hole in the structure), is a bug to fix before moving on.
- Before writing, find the obvious place: each folder, file and name has one place only. Hesitating between two places means the structure or the name is wrong.
- Same name, same number, same meaning everywhere. Symmetry is never broken for a special case; an exception is justified by the real dependency graph, never by "it is faster".
- Think as a map: show the tree and the arrows, not a paragraph.
- "This is not right yet" signals a real defect: look for it (asymmetry, vague word, forced slot) before defending the choice.
- Between two shapes, the simpler and more ordered wins. Deliver the real and complete: never an empty skeleton, never half a job.

## Before writing a line: the skill
Skills live in `.agents/skills/` (`.claude/skills` points there). Even for a small task, without waiting to be asked.

| Intent | Skill |
|---|---|
| "where do I put this", which slot, a refused import, a new game, two rules that clash | `principles` |
| a doc or a skill that is wrong, redundant, too long; after a change of tree or rule | `context-hygiene` |

## State
- ✅ **Names shown to players** are our own, clear and striking, never the name of a published game, with a capital on each key word (insider = The Whisperer; fake_artist = The Lying Brush; undercover = The Odd Word; linq = Secret Partners; detectives = Suspicious Paintings; flags = Lightning Flags; same_wave = Aim for the Idea; out_of_time = Say It, Mime It; rumor = The Wild Rumor; wink = The Sleepy Wink; Kemps, Cactus and the wink game are traditional games, so their usual word may stay); folders, ids and docs keep the first name.
- ✅ **Games**: Insider, Fake Artist, Undercover, Linq, Detectives (roles: setup → pass the phone → role → play turn by turn → vote → reveal the roles) and, played on screen without any role, Same Wave, Out of Time, The Rumor and Guess the Flag (a race to name the flag, one phone left on the table, a letter appears on demand, or every few seconds with a bar to see it coming, points fall as letters show; once the answer shows, one or more names can be ticked or unticked, or nobody). Player names persist between rounds.
- ✅ **Options**: each game lists its variants as options (`optionsOf<Game>.ts`: values and a default), shown in the Round panel, saved in the browser; the round functions receive the chosen values. **The count of a hidden role is never a yes or no**: it goes from 0 (or the fewest the game can live with) to 3 or 4, with `🎲` at the end. Only Insider differs: 0, 1 or everyone but the Game master (`countOfInsiders`), and `🎲` draws one of the three; when everyone is chosen, the table reads the same words as with `🎲`, so the surprise stays. In the games where the table shares a word (Fake Artist, Undercover, Detectives), the two hidden roles are the same options, `countOfWrongWords` (Impostor) and `countOfPlayersWithoutWord` (No word), dealt by `countsOfHiddenRoles`, which always leaves two players with the word. An option that only matters with another one says so (`onlyWhen`) and stays hidden otherwise: the panel never shows a useless choice. A count the table is too small for is not offered either (`maximumsOfOptions` of the game, `valuesThatFit`), and a table with players missing is shown what the minimum would give. A count of secret roles can be drawn at random (`🎲`, the value `COUNT_AT_RANDOM`) by `countOfRole`; the roles in play show the chosen option, never the drawn count. The id of an option is written on disk, so it keeps its first name (`countOfSpies` counts the Partners). **Time is always an option, off by default** (`WITHOUT_TIME`; only Out of Time cannot do without), never a clock imposed on the table.
- ✅ **No forced turns**: the phone never asks for a tap just to say whose turn it is. The screen says who starts (`labelOfFirstPlayer`) and what to do, then the table talks at its own pace (Insider, Linq, Undercover: one screen per lap, with its vote). A turn has its own screen only when the player touches the phone (choose a picture, see a target, pick a piece, guess words).
- ✅ **Tools of play** (`ToolsOfPlay`, two small glass buttons that always float side by side just above the bottom bar, in every game, never while the cards are dealt): the clock (`ClockOfTable`: a tap starts it, a tap pauses it; not in a game that `hasItsOwnClock`) and, apart from it, the reminder (`ContentOfReminder`): in a game of roles, first the card of one player, shown again after their name and a warning, then the rules and the roles, the same cards as in the Round panel. An Impostor reads the same card as at the start: the reminder never tells more.
- ✅ **Button over the panel** (`ButtonOverPanel`): on the setup screen, always one lit button and never two, on the last panel entirely in view on the right. The rail measures it at every scroll (`indexOfLastPanelInView`), so the light changes panel at the same moment as the pill of the bottom bar, and the buttons of the other panels stay hidden (`ButtonOfPanel`). It leads to the next panel, starts the round on the Round panel, and goes back to the games from the rules of a bonus game. When players are missing, the same button says so and adds the free seats: a warning is never a line that must be scrolled to.
- ✅ **Rules for someone who never played**: each game tells its `goal`, its `steps` (`ListOfSteps`: a title that is the action, one to four short sentences, an `example`) and its `endings` (`ListOfEndings`: `when` this happens, `result`), in foldable blocks (`BlockFoldable`), the goal open. **How to write a rule, so that a child understands**: one action per sentence, short sentences, in the order of play; say who does what, with "you" for one person and "everyone" or "the others" for the group; the same word for the same thing; no image, nothing implied; what to do without a word is a step of its own; each vote is told with the same words; an example with real words as soon as a step can be misread. A card game without the phone gives the points of its cards apart (`pointsOfCards`, in `CardOfPoints`). Roles are never mixed with the rules: they have their own card, never folded, which says for each role the options can deal (`rolesInPlayOf<Game>`) how many there are, what it `knows` and its `goal`; the same card comes back during the round. A `mission` is a few short lines (`\n` between two), the last one says how to win. **A rule is written once**: every step has a name (`steps.giveClue`), and the screens of play show these same steps (`steps` of the `Round` in `CardOfSteps`, one step alone in `CardOfText`), never another wording. A step must therefore be true in the rules and during the round; a step that depends on an option says so in its title, "(option)", and a variant of a card game "(variant)". On every screen of play, in this order: what is touched, the steps, the roles. **Nothing is left to guess**: the rules say who knows what, what to do with a word and without one, when to speak and when to stay silent, and what a tie gives.
- ✅ **Same words in every game**: Player (nothing special), Impostor (`Imposteur`: has another word and does not know it; in Insider, the one who knew the word from the start), No word (`Sans mot`: has none, the card says so), Partner (same word as another one). In code, ids say the fact: `wrongWord`, `withoutWord`, `insider`.
- ✅ **Role card**: the role and the word (white on a black pad, the biggest) on a full block in the accent color of the game, then what the player must do (`mission`) in its own card below. A long word shrinks to stay on its line (`WordInBig`), never cut in the middle. An Impostor with another word reads the same card as the others, with another word: `role` is what they read, `trueRole` is what the table learns at the reveal.
- ✅ **Drawing of Fake Artist**: a black sheet on the whole screen (`ScreenOfDrawing`), a mini palette at the bottom, and ✓ at the top right, which asks once before the vote. No turn, no count of strokes: the table plays by feel. The vote screen shows the finished drawing. The theme can be hidden by option (`themeOnScreen`). **The sheet is a canvas**: the pen (`penOfSheet`) draws straight on it, React only learns a stroke once the finger lifts.
- ✅ **Undercover and Linq never look alike**: in Undercover almost everyone has the same word, and one player is voted out each lap until a side wins; in Linq only a few Partners share a word, the others have none, and there is a single vote. A game that needs its own play after the cards registers its screen in `ENDS_OF_GAMES` (`src/99_app/07_screens/App.tsx`), like `ScreenOfUndercover`, `ScreenOfDrawing`, `ScreenOfDetectives` and `ScreenOfWink`; `ScreenVote` gives the vote and the reveal to those that need them.
- ✅ **Detectives** (inspired by Detective Club, marked Test): on one phone, each player picks a picture that evokes the word, it shows big to the whole table, then one screen gathers all the pictures to explain and to vote. An Impostor has another word of the list, and only finds out when the phone shows the word to all. **The pictures are old paintings and prints in the public domain**, as rich as possible, from the open collection of the Art Institute of Chicago: `paintings.json` keeps their title, artist and number at the museum, `assets/paintings/` their square crops (`.webp`, 640 pixels at most); never the artwork of a published game. The picture touched grows before it is played. All the hands load when the round starts (`keepPicturesReady`), so a weak network does not stop the game. With the option `kindOfPictures`, the table plays its own cards and the phone keeps the word and the vote.
- ✅ **Same Wave** (inspired by Wavelength, marked Test): one player sees a target hidden on a line between two opposites and gives one clue, the others slide the needle (`LineOfOpposites`, a finger on a native slider), the target shows, the points go to the whole table.
- ✅ **Out of Time** (inspired by Time's Up, marked Test): two teams make each other guess the same words over three rounds (talk, one word, mime; noises as a fourth, by option). **Its clock is the game itself**, the only one that is always on: the option chooses its length, never its absence. After each turn, the player corrects the words found before the phone goes to the other team.
- ✅ **The Rumor** (our own idea, marked Test): each turn one player is the star; the others each pick, in secret, one piece of an absurd rumor about them; the star reads the whole out loud, then says who picked each piece. A right guess gives the point to the star, a wrong one to the author. The story follows the order of the kinds of pieces, never the order of the phone, so nobody can deduce an author.
- ✅ **Wink** (the traditional wink game, marked Test): the Sandman sends people to sleep with a wink, never "kills": it stays a family game. The phone keeps who is awake and judges the accusations; a wrong one puts the accuser to sleep.
- ✅ **Reveal of the roles** (`ScreenVote`): the button is in the bottom bar, never among the rules, and asks once, so nobody spoils the round by mistake; then the roles show with the endings of the rules ("Who wins?").
- ✅ **End of a round**: every end (roles revealed, winners, scores) shows the same two buttons side by side (`ButtonsOfEnd`), with the look of the start button: change game (back to the list of games) and play again (same game, same players and options, a new deal). A round starts in one way only, `startGame` of `storeOfTable`.
- ✅ **Topics**: the games where the table chats show a topic (`CardOfTopic`, `topics/`), never the same twice before the whole list is used.
- ✅ **Regulars**: every name that played once is kept for good in the browser (`regulars` in `storeOfTable`), in a card under the players, in the same panel (`CardOfRegulars`): it shows only the names not seated, a tap seats one, the cross of a player frees the seat, "Forget some names" erases a name. No scores for now, the author set them aside. The browser is asked not to clean it (`keepSavedData`).
- ✅ **Transition**: going into a game and coming back zoom and fade (`changeScreenSmoothly`, the view transitions of the browser); an old browser, or a phone set to reduce motion, changes at once.
- ✅ **Bonus** (under the games, two columns): the games that need no phone (`kind: 'without_phone'`, only their rules: Kemps and Cactus with real cards) and links to free games on other sites (`LINKS_OF_TABLE`, one address per language in `src/99_app/00_meta/addressesOfLinks.ts`).
- ✅ **Game tiles** (`CardOfGame`): every tile has exactly the same size, in every language and on every screen: the emoji beside the name (two lines at most), then a description that fills exactly two lines (30 to 40 letters, kept by `src/translations.test.ts`). The rows of the grid are equal, so a text too long would make all the tiles grow together, never one alone.
- ✅ **Test label**: a new game carries `isInTest` in `gamesOfTable`, shown as a small "Test" label on its card, until the author approves the game. Never remove it without their word.
- ✅ **Safe taps**: after each change of screen or turn, the bottom bar sleeps half a second (`BarAfterWait`), so a double tap never shows the role of the next player; leaving a round asks twice (`BarOfPlay`). The phone never sleeps during a game (`keepScreenAwake`).
- ✅ **Mobile first**: a rail of three swipeable panels, always the same for every game: Players at the far left, Games (shown first when the app opens), Round (options, rules, roles, and the start button), and a glass bottom bar whose pill follows the scroll; on a wide screen several panels show side by side, the pill widens, then disappears once every panel is visible. The gear at the top right opens the settings popup. One accent color per game. Sizes mirror the SA2 project, and the chosen game glows like its pinned card (`glow-of-choice`, animated by opacity so an old phone does not repaint). Backgrounds chosen in the settings: particles, worms, rain, water, space, leaves, swell, none. Words, themes and flags rotate: what was dealt is remembered in the browser, so nothing comes back before the whole list is used.
- ✅ **Multilingual**: English and French, chosen in Games; one file per language, ready for more.
- ✅ **The original prototype** lives on the `vybe-origine` branch (`git show vybe-origine:index.html`). A source of ideas, never code to copy.

## Paths: always relative
- Every path is written from the repo root: in commands, docs, skills, answers (`src/00_shared/05_components/Card.tsx`).
- Never an absolute path (`/Users/…`, `~/…`), never a `cd` outside the repo, never a file written outside the repo. A draft goes in `scratch/` (ignored by git).
- In code, TypeScript and CSS alike, a path starts at `src` with the alias `@/` (`@/00_shared/05_components/Card.tsx`, `url('@/00_shared/05_components/assets/fonts/lexend_deca.ttf')`). Never `../`. The only `./` allowed: a component's `.css`, imported by it.

## The map
```
src/
├── index.html                 the page, loads 99_app/main.tsx
├── manifest.json              the installable phone app
├── architecture.test.ts       checks the map during bun test
├── translations.test.ts       checks every language has its files, with the same keys
├── 00_shared/                 the toolbox: the 8 slots, always
│   ├── 00_meta/               keysOfStorage
│   ├── 01_types/              Game, LinkOfTable, OptionOfGame, Round, RoleCard, RoleInPlay, TurnOfPlayer, Particle, Point, DirectionOfTransition, StateOfIndicator, NameOfScreen, NameOfBackground, Language, TextsOfTable, TextsOfGame
│   ├── 02_constants/          players, ticking, canvas, particles, worms, rain, water, space, leaves, swell, rail, backgrounds, options, hiddenRoles, languages, texts/ (english.json, french.json), textsOfTable, topics/, topicsOfTable
│   ├── 03_functions_pure/     shuffle, pickOne, pickUnseen, indexOfGameWithId, nameOfWord, countOfLettersOfLongestPart, countOfRole, countsOfHiddenRoles, turnsOfPlayers, optionsOfGame, fillTemplate, namesOfPlayers, regulars, buttonsOfPlayers, linesOfPlayers, ranksOfPoints, rowsOfScores, clockOfSeconds, particles, groupOfPanels, geometryOfNavigation
│   ├── 04_functions_external/ randomNumber, startTickingEverySecond, startWait, keepScreenAwake, keepPageStill, startLoopOfCanvas, readerOfColorEverySecond, makeDrawingOf (Particles, Worms, Rain, Water, Space, Leaves, Swell), railOfPanels, indicatorOfNavigation, drawingOfIndicator, followingOfIndicator, landingOfIndicator, measureOfNavigation, bounceOfItem, prefersReducedMotion, storageOfTexts, storageOfPlayers, keepSavedData, dealTopic, dealGame, changeScreenSmoothly, storageOfLanguage, storageOfBackground, storageOfNamesSeen, storageOfGame, storageOfOptions, languageOfPage, accentOfPage, colorsOfPage
│   ├── 05_components/         Panel, NavBar, Modal, BarOfActions, Button, ButtonOverPanel, ButtonOfIcon, Card, CardOfGame, Badge, ChipsOfChoices, GroupOfChoices, ButtonsOfPlayers, ChipsOfNames, BlockFoldable, CardOfText, ListOfRoles, ListOfSteps, ListOfEndings, TextField, Icon, BoxOfRole, DotsOfProgress, BarOfTime, ListOfScores, PanelOfPass, ListNumbered, WordInBig
│   │   ├── assets/            fonts/ (Lexend Deca), icons/ (svg)
│   │   └── styles/            variablesColor, variablesFont, variablesSpace, variablesRadius, variablesShadow, materials, layout, basics, transitions
│   ├── 06_stores/             storeOfTable (language, background, players, regulars, game, options, panel, round, turn, screen)
│   └── 07_screens/            ScreenSetup (RailOfPanels, NavigationOfPanels, ContentOfGames, ContentOfRound, ContentOfPlayers, CardOfRegulars, CardOfOptions, CardOfRules, CardOfPoints, CardOfRoles, ButtonOfPanel, ButtonOfStart, ButtonOfSettings), ToolsOfPlay (ClockOfTable, ContentOfReminder), CardOfPlayer, CardOfSteps, BarAfterWait, BarOfPlay, ButtonsOfEnd, ScreenToPassPhone, ScreenPass, ScreenReveal, ScreenEnd, ScreenVote, ScreenOfWinners, CardOfTopic, ScreenOfScores
├── 01_game_insider/           01_types (textsOfInsider), 02_constants (texts/, words/, textsOfInsider, wordsOfInsider, optionsOfInsider, rulesOfInsider), 03_functions_pure (roundOfInsider, rolesInPlayOfInsider)
├── 01_game_cactus/            played without the phone: only its texts and rulesOfCactus
├── 01_game_detectives/        the same slots; paintings, namesOfPaintings, handsOfPictures, stateOfDetectives, keepPicturesReady, addressesOfPaintings, assets/paintings/, Painting, GridOfPictures, HandOfPictures, ScreenOfDetectives
├── 01_game_fake_artist/       the same slots; themes/ and ThemeOfFakeArtist instead of words; StrokeOfDrawing, FrameOfDrawing, colorsOfDrawing, sheetOfDrawing, drawing, inkOfSheet, penOfSheet, PaletteOfColors, SheetOfDrawing, PictureOfDrawing, ScreenOfDrawing
├── 01_game_flags/             a game played on screen: countries/, flags (drawn from short lines), stateOfFlags, viewOfFlag, Flag, SlotsOfName, storeOfFlags, ScreenOfFlags
├── 01_game_kems/              the same as cactus
├── 01_game_linq/              the same slots
├── 01_game_out_of_time/       a game played on screen: words/, stepsOfRounds, teamsOfPlayers, stateOfOutOfTime, PadOfWord, ButtonsOfWords, storeOfOutOfTime, ScreenOfOutOfTime
├── 01_game_rumor/             a game played on screen: pieces/ (one list per KindOfPiece) instead of words, rumorsToWrite, stateOfRumor, ButtonsOfPieces, StoryOfRumor, storeOfRumor, ScreenOfRumor
├── 01_game_same_wave/         a game played on screen: scales/ (pairs of opposites) instead of words, targetOfScale, stateOfSameWave, LineOfOpposites, storeOfSameWave, ScreenOfSameWave
├── 01_game_undercover/        the same slots; pairs/ and PairOfWords instead of words; stateOfUndercover, ScreenOfUndercover
├── 01_game_wink/              the same slots, without words; maximumsOfOptionsOfWink, stateOfWink, ScreenOfWink
└── 99_app/                    main.tsx mounts React ; 00_meta/addressesOfLinks ; 02_constants/gamesOfTable, linksOfTable, links/ ; 07_screens (App picks the screen; BackgroundOfCanvas), 02_constants/makersOfBackgrounds
```

| Slot | What it holds (what can be checked) | Side |
|---|---|---|
| `00_meta` | names written outside the code: `localStorage` keys, addresses | engine |
| `01_types` | types, no running code; the `.d.ts` | engine |
| `02_constants` | constants written in code; data lists as `.json` | engine |
| `03_functions_pure` | same input, same output; no randomness, clock, DOM, storage or network | engine |
| `04_functions_external` | one effect: randomness, clock, `localStorage`, vibration, network | engine |
| `05_components` | stateless React: props in, JSX out; its `.css` beside it; `assets/` and `styles/` | screen |
| `06_stores` | live state: one zustand store per subject | state |
| `07_screens` | React with state or effects: reads stores, composes components | screen |

- **A screen of play is one file per step**: `ScreenOf<Game>.tsx` only picks the step from the state; each step has its own file, `ScreenTo…` when someone acts (`ScreenToChoosePiece`), `ScreenOf…` when it shows a result (`ScreenOfVerdict`). Passing the phone to someone is `ScreenToPassPhone`, the same in every game.
- **`00_shared` has its 8 slots, always, even empty**: it is the model and the toolbox of every game. What serves more than one game goes there.
- **One game = one group `01_game_<game>`**, with only the slots it needs. A game knows only `00_shared`, never another game. Every game gets the same screens for free: panels, rules, roles, vote.
- `99_app` assembles: the list of games, the screen shown, the background. At its root, only `main.tsx`.
- Engine (00 to 04): never `react`, `react-dom`, `zustand`. `.tsx`: only in `05` and `07`.

## The strict DAG
- **A group reads groups with a smaller number. Inside its group, a slot reads slots with a smaller number and itself.** Never upward, never between groups of the same number.
- Only exception: `99_app/main.tsx` reads its whole group.
- `src/architecture.test.ts` checks all of this during `bun test`. A refused import is not a rule to dodge: the code is in the wrong place.

## The four principles
Conflict: 1 > 2 > 3. The 4th is not negotiable but never breaks the other three. Two rules that clash: propose a compromise, never defend a rule for the rule.

1. **Everything is understood at first read, even by a child, even in a hundred years.** Code reads like a story, alone, without opening another file. Simple words, short functions, one idea per line. At equal result, the most explicit form wins, even a bit slower.
2. **The tree is a map.** Numbers say who uses whose code: dependencies are read in the file explorer.
3. **One datum, one owner, one meaning.** A store owns a state; a screen reads it and sends it actions; a component only receives props. Never a copy that drifts.
4. **Light as a feather.** It runs on an old phone, offline, in the middle of a game: nothing recomputes or redraws without a reason.

## Naming (absolute rule)
- No abbreviation: full English words. Forbidden among others: `props`, `idx`, `ctx`, `btn`, `msg`, `info`, `tmp`, `img`, `el`, `fn`, `cb`, `util`, `helper`. The test refuses those in file names; in code it is on you.
- The first word answers "what is it?", the next ones "of what?": `PropertiesOfCard`, `roundOfInsider`, `storeOfTable`, `wordsOfLinq`.
- Folders in `snake_case`, numbered `NN_`. React component: `PascalCase.tsx` and its `PascalCase.css`. Any other `.ts`, `.json`, global style: `camelCase`. Asset: `snake_case.svg`.
- A function that acts starts with a verb (`readSavedNamesOfPlayers`, `startTickingEverySecond`, `shuffle`). A pure function may carry the name of the value it returns (`clockOfSeconds`).
- A name that leaves a question open gets renamed, never a comment instead.
- A string written to disk (a `localStorage` key) never changes: it lives in `00_meta`.

## Languages
- **One file per language, never two languages in one file.** Each module has its translation folders in `02_constants`: `texts/` (what the interface shows), `words/` or `themes/` (a game's content), with `english.json`, `french.json`…
```
02_constants/texts/english.json   ──┐
02_constants/texts/french.json    ──┼─→ 02_constants/textsOfInsider.ts : Record<Language, TextsOfInsider>
01_types/textsOfInsider.ts        ──┘   (a key forgotten in one language = TypeScript error)
```
- Never a text written in a screen, a component or a function: it is read from `TEXTS_OF_…[language]`. A text with a value is a template (`"Turn: {position} / {count}"`) filled by `fillTemplate`: each language places the values in its own order.
- **Word lists are native, not translated**: each language has its own list, chosen to play in that language (double meanings, culture). **At least 300 entries per game**, about the same in every game, hard and clever rather than obvious; only the flags stay limited, each one is drawn.
- `src/translations.test.ts` checks: one file per language in each translation folder, the same keys everywhere, no empty list, no duplicate word.
- **Add a language**: its name in `Language` (`01_types/language.ts`), in `LANGUAGES` and `TAGS_OF_LANGUAGES` (`02_constants/languages.ts`), then a `<language>.json` in each translation folder and a line in each `Record<Language, …>`; TypeScript and the test show every miss.
- The language lives in `storeOfTable`, saved in `localStorage`; on first launch, the first language the browser knows. A round is dealt in the chosen language.

## Style
- `for … of`, no `.map().filter().reduce()` chain (a single `.map` to render a JSX list). No nested ternary. Bottom-up: the function that depends on nothing first, the exported entry point last.
- Named exports only, never `export default`. Imports with their extension (`.ts`, `.tsx`, `.json`, `.svg`). `import type` for a type.
- A function that can fail says so in its return type (`null`), never `throw`. Only `04` catches browser errors.
- Randomness comes in as a parameter (`shuffle(cards, random)`): a round replays identically in a test.
- Zero AI-written comments; never delete the author's. Dead code is deleted.
- Colors, spaces, radii: only the variables of `src/00_shared/05_components/styles/`, never a hex value in a component.
- One file = one piece; beyond 300 lines (the test refuses it), it becomes a folder. Only a list of a language (`words/`, `pairs/`, `themes/`, `scales/`, `pieces/`, `topics/`) may be longer: it is data, not code.

## Collaboration
- No new dependency without the author's explicit approval. Today: `react`, `react-dom`, `zustand`; for development `typescript`, `@types/bun`, `@types/react`, `@types/react-dom`. `bunfig.toml` pins exact versions and imposes a 3-day minimum age on any new version.
- Bun is the only tool, formatter included (`bun fmt`): never `npm`, `npx`, `node`, Prettier. Any install on the machine goes through Homebrew, after approval.
- "You are my eyes": never a screenshot. `bun run dev` only checks that the page is served; the rendering is described by the author.
- Before coding: explain in simple words the concept at play (a hook, a store, JSX) if the author has not met it here yet.
- Never a manual line break in the middle of a paragraph or a bullet.
- Git: commit each green step alone, directly on `main`, no branch (`vybe-origine` is never touched). Message in English, ultra simple and short, like written by hand ("Add rules panel").
- **Commits and pushes in the author's name, always**: their git config, never `--author`, never a `Co-Authored-By` line, never a signature or a mention of an AI, in a commit as in a pull request. Never `git push --force`, never `git reset --hard`. If the push fails, give `! git push` to the author without retrying.
- The repo is private and proprietary: `LICENSE` says all rights reserved.

## Build and verify
- `bun install` once, then `bun run dev`: `http://localhost:50003`, reloaded on every save (`bun run dev-phone` opens it on the Wi-Fi for a real phone). `bun run build` writes the site to `dist/`.
- Every pure computation has its test, beside it (`roundOfInsider.test.ts`).
- After each change, and before finishing: `bun run verify` (types, format, tests), until zero errors. Broken format: `bun fmt`.
