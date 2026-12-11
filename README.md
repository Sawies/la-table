# La Table — manuel d'utilisation
Une web app pour animer les jeux de société à rôles secrets sur un seul téléphone qui passe de main en main : on choisit le jeu et les joueurs, chacun découvre son rôle en cachette, puis le chrono rythme les phases. Les règles du code sont dans `AGENTS.md`.

## 1. Ce qu'il faut sur la machine (une seule fois)
| Outil | Pourquoi | Commande |
|---|---|---|
| `bun` | installe, lance, formate, teste et construit l'app | `brew install bun` |

Puis, dans le dossier du projet :
```
bun install
```

## 2. Lancer l'app
```
bun run dev
```
- Ouvre `http://localhost:50003`. Chaque sauvegarde recharge la page toute seule.
- Sur le téléphone, même Wi-Fi : `bun run dev-phone`, puis l'adresse de l'ordinateur à la place de `localhost` (`ipconfig getifaddr en0` la donne).
- `bun run build` écrit le site prêt à publier dans `dist/`.

## 3. Se servir de l'app
- **Réglages** : la langue (English ou Français), le jeu, puis les joueurs (4 au minimum) ; un nom vide devient « Joueur N » (« Player N » en anglais). La langue et les noms restent pour la partie suivante.
- **Passe le téléphone** : l'app nomme le joueur suivant ; il appuie sur « Voir mon rôle », le lit en cachette, puis « Cacher et passer au suivant ».
- **Les jeux** :
  - **Insider** : un maître du jeu et un insider connaissent le mot secret, les autres sont citoyens. Chrono : 5 min de questions.
  - **Fake Artist (avec Undercover)** : tous voient le thème ; les artistes ont le mot, l'undercover un mot proche, le fake artist rien. Chrono : deux tours de dessin (20 s par joueur), puis 1 min de débat.
  - **Linq** : deux espions partagent un mot, les autres ont une carte neutre. Pas de chrono.
- **Fin de manche** : le résumé, l'ordre du tour, le chrono (démarrer, pause, reprendre, réinitialiser ; il enchaîne les phases seul), puis « Nouvelle manche ».
- **Changer les mots** : un fichier JSON par jeu et par langue, chaque langue avec sa propre liste : `src/01_game_insider/02_constants/words/french.json`, `src/01_game_fake_artist/02_constants/themes/french.json`, `src/01_game_linq/02_constants/words/french.json` (et `english.json` à côté).
- **Changer un texte** : ceux des écrans dans `src/00_shared/02_constants/texts/<langue>.json`, ceux d'un jeu dans son `texts/<langue>.json`. Les `{count}`, `{theme}`… se remplacent par la vraie valeur.
- **Ajouter une langue** : la recette est dans `AGENTS.md`, section « Les langues ».

## 4. Le dossier
```
la-table/
├── AGENTS.md          la loi du code, pour toutes les IA
├── README.md          ce manuel
├── .agents/skills/    les recettes des IA (.claude/skills y pointe)
├── .claude/           permissions de Claude Code, commits sans signature d'IA
├── package.json       les dépendances et les commandes
├── bunfig.toml        versions exactes, 3 jours d'âge minimal, réglages du formateur
├── tsconfig.json      TypeScript strict, l'alias @/ vers src/
└── src/
    ├── 00_shared/     la boîte à outils, ses 8 cases toujours là
    ├── 01_game_*/     un dossier par jeu : ses mots, ses textes, ses règles, sa distribution des rôles
    └── 99_app/        l'assemblage : la liste des jeux, l'écran affiché
```
- Les dossiers sont en `snake_case`. Chaque groupe est découpé en cases numérotées, de `00_meta` à `07_screens` : un numéro plus grand utilise les plus petits, jamais l'inverse. Le détail est dans `AGENTS.md`.
- **Ajouter un jeu** : un dossier `src/01_game_<game>/` avec ses textes et ses mots, un JSON par langue, et sa fonction de distribution, puis une entrée (emoji, teinte, textes, distribution) dans `src/99_app/02_constants/gamesOfTable.ts`.

## 5. Vérifier
```
bun run verify
```
- Vérifie les types, le format (réparé par `bun fmt`) et les tests : chaque langue complète, la distribution de chaque jeu, le chrono, une manche complète, et l'architecture (chaque fichier à sa case, chaque import vers un numéro plus petit, aucun nom abrégé, aucun fichier de plus de 300 lignes).
