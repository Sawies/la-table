# La Table
Une web app pour animer les jeux de société à rôles secrets autour d'une table, sur un seul téléphone qui passe de main en main : on choisit le jeu et les joueurs, chacun découvre son rôle en cachette, puis le chrono rythme les phases. Bun, React 19, TypeScript strict, zustand.

Ce fichier est la loi, les skills sont les recettes, le code reste la vérité. Il vaut pour toutes les IA : Claude Code, opencode et les autres le lisent seuls.

- **Réponses en français, courtes, lisibles en CLI** : le verdict d'abord, puis quelques puces. Pas de préambule, pas de récap. Une seule recommandation assumée plutôt qu'un catalogue. Le détail ne se donne que si l'auteur le demande. Un message finit par au plus deux blocs, toujours dans cet ordre, toujours à la toute fin, chacun commence par sa ligne titre seule : `👀 À VÉRIFIER PAR TOI` (une puce numérotée par chose à regarder : où cliquer, ce qui doit apparaître) puis `❓ À TRANCHER` (une puce numérotée par question, une phrase simple, options entre parenthèses, ma recommandation en premier). Jamais une vérification ni une question au milieu du texte. Rien à vérifier ou à trancher : pas de bloc. Le reste du message : une ligne par fait, un emoji en tête pour l'état (✅ fait, 🔄 en cours, ⏳ à venir, ⚠️ problème), des mots-clés en gras, pas de tableau large, pas de paragraphe de plus de deux lignes.

## Comment penser ici
- **L'ordre est la fonctionnalité.** Une arborescence limpide n'est pas du confort : c'est ce qui fait vivre le projet. Un désordre, même petit (un nom flou, une asymétrie, une case forcée, un trou dans la structure), est un bug à corriger avant d'avancer.
- Avant d'écrire, trouve la place évidente : chaque dossier, chaque fichier, chaque nom a une place et une seule. Hésiter entre deux places veut dire que la structure ou le nom est faux.
- Même nom, même numéro, même sens partout. La symétrie ne se casse jamais pour un cas particulier ; une exception se justifie par le vrai graphe des dépendances, jamais par « c'est plus rapide ».
- Pense en carte : montre l'arbre et les flèches, pas un paragraphe.
- « Ce n'est pas encore bon » signale un vrai défaut : cherche-le (asymétrie, mot vague, case forcée) avant de défendre ton choix.
- Entre deux formes, la plus simple et la plus ordonnée gagne. Livre du réel et du complet : jamais un squelette vide, jamais un travail à moitié.

## Avant d'écrire une ligne : la skill
Les skills vivent dans `.agents/skills/` (`.claude/skills` y pointe). Même pour une petite tâche, sans attendre qu'on la nomme.

| L'intention | La skill |
|---|---|
| « où je mets ça », quelle case, un import refusé, un nouveau jeu, deux règles qui se battent | `principes` |
| une doc ou une skill fausse, redondante, trop longue ; après un changement d'arborescence ou de règle | `hygiene-contexte` |

## L'état
- ✅ **Le site vybe est reconstruit** : Insider, Fake Artist avec Undercover, Linq ; écrans réglages → passe le téléphone → rôle → fin de manche et chrono en phases. Les noms des joueurs restent d'une partie à l'autre.
- ✅ **Le prototype d'origine** vit sur la branche `vybe-origine` (`git show vybe-origine:index.html`). Une source d'idées, jamais du code à recopier.

## Les chemins : toujours relatifs
- Tout chemin s'écrit depuis la racine du dépôt : dans les commandes, les docs, les skills, les réponses (`src/00-shared/05-components/Card.tsx`).
- Jamais de chemin absolu (`/Users/…`, `~/…`), jamais de `cd` hors du dépôt, jamais de fichier écrit hors du dépôt. Un brouillon va dans `scratch/` (ignoré par git).
- Dans le code, TypeScript comme CSS, un chemin part de `src` par l'alias `@/` (`@/00-shared/05-components/Card.tsx`, `url('@/00-shared/05-components/assets/fonts/lexend-deca.ttf')`). Jamais `../`. Seul `./` permis : le `.css` d'un composant, importé par lui.

## La carte
```
src/
├── index.html                 la page, charge 99-app/main.tsx
├── manifest.json              l'app installable sur téléphone
├── architecture.test.ts       vérifie la carte pendant bun test
├── 00-shared/                 la boîte à outils : les 8 cases, toujours
│   ├── 00-meta/               keysOfStorage
│   ├── 01-types/              Game, Round, RoleCard, PhaseOfTimer, StateOfTimer, NameOfScreen
│   ├── 02-constants/          players, ticking
│   ├── 03-functions-pure/     shuffle, pickOne, namesOfPlayers, clockOfSeconds, timerOfPhases
│   ├── 04-functions-external/ randomNumber, startTickingEverySecond, storageOfPlayers
│   ├── 05-components/         Button, Card, ChoiceField, TextField, Icon, BoxOfRole, ClockOfPhases, ListOfOrder
│   │   ├── assets/            fonts/ (Lexend Deca), icons/ (svg)
│   │   └── styles/            variablesColor, variablesFont, variablesSpace, variablesRadius, variablesShadow, materials, basics
│   ├── 06-stores/             storeOfTable (joueurs, manche, écran), storeOfTimer
│   └── 07-screens/            ScreenSetup, ScreenPass, ScreenReveal, ScreenEnd
├── 01-game-insider/           02-constants (mots en JSON, règles), 03-functions-pure (roundOfInsider)
├── 01-game-fake-artist/       01-types, 02-constants, 03-functions-pure (roundOfFakeArtist)
├── 01-game-linq/              02-constants, 03-functions-pure (roundOfLinq)
└── 99-app/                    main.tsx monte React ; 02-constants/gamesOfTable ; 07-screens/App choisit l'écran
```

| Case | Ce qu'elle contient (ce qui se vérifie) | Côté |
|---|---|---|
| `00-meta` | les noms écrits ailleurs que dans le code : clés de `localStorage`, adresses | moteur |
| `01-types` | des types, aucun code qui s'exécute ; les `.d.ts` | moteur |
| `02-constants` | des constantes écrites dans le code ; les listes de données en `.json` | moteur |
| `03-functions-pure` | même entrée, même sortie ; ni hasard, ni horloge, ni DOM, ni stockage, ni réseau | moteur |
| `04-functions-external` | un effet : hasard, horloge, `localStorage`, vibration, réseau | moteur |
| `05-components` | du React sans état : des props entrent, du JSX sort ; son `.css` à côté ; `assets/` et `styles/` | écran |
| `06-stores` | l'état vivant : un store zustand par sujet | état |
| `07-screens` | du React avec état : lit les stores, compose les components | écran |

- **`00-shared` a ses 8 cases, toujours, même vides** : c'est le modèle et la boîte à outils de tous les jeux. Ce qui sert à plus d'un jeu y va.
- **Un jeu = un groupe `01-game-<jeu>`**, avec seulement les cases dont il a besoin. Un jeu ne connaît que `00-shared`, jamais un autre jeu.
- `99-app` assemble : la liste des jeux, l'écran affiché. À sa racine, seulement `main.tsx`.
- Moteur (00 à 04) : jamais `react`, `react-dom`, `zustand`. `.tsx` : seulement dans `05` et `07`.

## Le DAG strict
- **Un groupe lit les groupes de numéro plus petit. Dans son groupe, une case lit les cases de numéro plus petit et elle-même.** Jamais vers le haut, jamais entre groupes de même numéro.
- Seule exception : `99-app/main.tsx` lit tout son groupe.
- `src/architecture.test.ts` vérifie tout cela pendant `bun test`. Un import refusé n'est pas une règle à contourner : le code est au mauvais endroit.

## Les quatre principes
Conflit : 1 > 2 > 3. Le 4 ne se négocie pas mais ne casse jamais les trois autres. Deux règles qui se battent : propose un compromis, ne défends jamais une règle pour la règle.

1. **Tout se comprend du premier coup, même par un enfant, même dans cent ans.** Le code se lit comme une histoire, seul, sans ouvrir un autre fichier. Des mots simples, des fonctions courtes, une idée par ligne. À résultat égal, la forme la plus explicite gagne, même un peu plus lente.
2. **L'arborescence est une carte.** Les numéros disent qui utilise le code de qui : on lit les dépendances dans l'explorateur de fichiers.
3. **Une donnée, un propriétaire, un sens.** Un store possède un état ; un écran le lit et lui envoie des actions ; un composant ne reçoit que des props. Jamais de copie qui dérive.
4. **Léger comme une plume.** Ça tourne sur un vieux téléphone, hors ligne, au milieu d'une partie : rien ne se recalcule ni ne se redessine sans raison.

## Le nommage (règle absolue)
- Aucune abréviation : des mots anglais complets. Interdits entre autres : `props`, `idx`, `ctx`, `btn`, `msg`, `info`, `tmp`, `img`, `el`, `fn`, `cb`, `util`, `helper`. Le test refuse ceux des noms de fichiers ; dans le code, c'est à toi.
- Le premier mot répond à « c'est quoi ? », les suivants à « de quoi ? » : `PropertiesOfCard`, `roundOfInsider`, `storeOfTable`, `wordsOfLinq.json`.
- Dossiers en `kebab-case`, numérotés `NN-`. Composant React : `PascalCase.tsx` et son `PascalCase.css`. Tout autre `.ts`, `.json`, style global : `camelCase`. Asset : `kebab-case.svg`.
- Une fonction qui agit commence par un verbe (`readSavedNamesOfPlayers`, `startTickingEverySecond`, `shuffle`). Une fonction pure peut porter le nom de la valeur qu'elle rend (`clockOfSeconds`).
- Un nom qui laisse une question ouverte se renomme, jamais un commentaire à la place. Le texte affiché est en français ; le code est en anglais.
- Une chaîne écrite sur disque (clé de `localStorage`) ne change jamais : elle vit dans `00-meta`.

## Le style
- `for … of`, pas de chaîne `.map().filter().reduce()` (un seul `.map` pour rendre une liste en JSX). Pas de ternaire imbriqué. Bottom-up : la fonction qui ne dépend de rien d'abord, le point d'entrée exporté en dernier.
- Exports nommés seulement, jamais `export default`. Imports avec leur extension (`.ts`, `.tsx`, `.json`, `.svg`). `import type` pour un type.
- Une fonction qui peut échouer le dit dans son type de retour (`null`), jamais `throw`. Seule `04` attrape les erreurs du navigateur.
- Le hasard entre en paramètre (`shuffle(cards, random)`) : une manche se rejoue à l'identique dans un test.
- Zéro commentaire écrit par une IA ; ne supprime jamais celui de l'auteur. Le code mort se supprime.
- Couleurs, espaces, arrondis : seulement les variables de `src/00-shared/05-components/styles/`, jamais un hexadécimal dans un composant.
- Un fichier = un morceau ; au-delà de 300 lignes (le test le refuse), il devient un dossier.

## Collaboration
- Aucune nouvelle dépendance sans l'accord explicite de l'auteur. Aujourd'hui : `react`, `react-dom`, `zustand` ; pour le développement `typescript`, `@types/bun`, `@types/react`, `@types/react-dom`. `bunfig.toml` fige les versions exactes et impose 3 jours d'âge minimal à toute nouvelle version.
- Bun est le seul outil, formateur compris (`bun fmt`) : jamais `npm`, `npx`, `node`, Prettier. Toute installation sur la machine passe par Homebrew, après accord.
- « Tes yeux, c'est moi » : jamais de capture d'écran. `bun run dev` vérifie seulement que la page se sert ; le rendu, c'est l'auteur qui le décrit.
- Avant de coder : explique en mots simples le concept en jeu (un hook, un store, le JSX) si l'auteur ne l'a pas encore croisé ici.
- Jamais de retour à la ligne manuel au milieu d'un paragraphe ou d'une puce.
- Git : commite seul chaque étape verte, directement sur `main`, sans branche (`vybe-origine` ne se touche jamais). Message en français, court et humain, comme écrit à la main (« Écran de révélation des rôles »).
- **Commits et push au nom de l'auteur, toujours** : sa config git, jamais `--author`, jamais de ligne `Co-Authored-By`, jamais de signature ni de mention d'une IA, dans un commit comme dans une pull request. Jamais `git push --force`, jamais `git reset --hard`. Si le push échoue, donne `! git push` à l'auteur sans réessayer.

## Build et vérification
- `bun install` une fois, puis `bun run dev` : `http://localhost:50003`, rechargé à chaque sauvegarde (`bun run dev-phone` l'ouvre au Wi-Fi pour un vrai téléphone). `bun run build` écrit le site dans `dist/`.
- Tout calcul pur a son test, à côté de lui (`roundOfInsider.test.ts`).
- Après chaque modification, et avant de finir : `bun run verify` (types, format, tests), jusqu'à zéro erreur. Format cassé : `bun fmt`.
