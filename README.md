# La Table — manuel d'utilisation

Une web app pour animer les jeux de société à rôles secrets sur un seul téléphone qui passe de main en main : on choisit le jeu et les joueurs, chacun découvre son rôle en cachette, puis le chrono rythme les phases. Les règles du code sont dans `AGENTS.md`.

## 1. Ce qu'il faut sur la machine (une seule fois)
| Outil | Pourquoi | Commande |
|---|---|---|
| `bun` | installe, lance, teste et construit l'app | `brew install bun` |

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
- **Aujourd'hui** : le projet repart de zéro, la page n'affiche qu'une carte « La Table ».
- **Le prototype d'origine** (branche `vybe-origine`, à reconstruire ici) :
  - **Configuration** : le jeu (Insider, Fake Artist avec Undercover, Linq) et les joueurs, 4 au minimum, renommables.
  - **Passe le téléphone** : l'app nomme le joueur suivant, qui regarde son rôle en cachette puis le cache.
  - **Rôles** : Insider tire un maître du jeu, un insider et des citoyens autour d'un mot secret ; Fake Artist tire un faussaire sans mot et un undercover au mot proche ; Linq tire deux espions qui partagent un mot.
  - **Fin et chrono** : l'ordre du tour, puis un chrono en phases (dessin, débat, questions) avec pause et remise à zéro.
- Le relire : `git show vybe-origine:index.html`.

## 4. Le dossier
```
la-table/
├── AGENTS.md            la loi du code, pour toutes les IA
├── CLAUDE.md            une ligne : importe AGENTS.md pour Claude Code
├── opencode.json        la config d'opencode
├── .agents/skills/      les recettes des IA (.claude/skills y pointe)
├── .claude/settings.json  permissions de Claude Code, commits sans signature d'IA
├── package.json         les dépendances et les commandes
├── bunfig.toml          versions exactes, 3 jours d'âge minimal
├── tsconfig.json        TypeScript strict, l'alias @/ vers src/
└── src/
    ├── index.html       la page
    ├── manifest.json    l'app installable sur téléphone
    ├── architecture.test.ts  vérifie la carte du code
    ├── 00-shared/       ce que plusieurs jeux partagent
    └── 99-app/          le montage, le choix de l'écran, le thème
```
- Chaque jeu deviendra un dossier `01-group-<jeu>/`, découpé en cases numérotées (`01-types`, `02-constants`, `03-functions-pure`… `07-screens`) : un numéro plus grand utilise les plus petits, jamais l'inverse.

## 5. Vérifier
```
bun run verify
```
- Vérifie les types, le format (réparé par `bun run format`) et les tests, dont celui de l'architecture : chaque fichier à sa case, chaque import vers un numéro plus petit, aucun nom abrégé, aucun fichier de plus de 300 lignes.
