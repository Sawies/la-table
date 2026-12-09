---
name: principes
description: Tranche où va un bout de code et les doutes d'architecture. Sur « où je mets ça », « quelle case », « quel groupe », « composant ou écran », « store ou pas », « je peux importer ça ? », un import refusé par le test, deux règles qui se contredisent, une envie d'abstraction ou de dépendance.
---

# Placer le code et trancher les doutes

La loi est dans `AGENTS.md`. Ici : la procédure.

## 1. Trouve la case en cinq questions, dans l'ordre

1. C'est un **nom écrit ailleurs que dans le code** (clé de `localStorage`, adresse) ? → `00-meta`.
2. Ça **touche React** (JSX, hook) ? Oui → `05-components` (sans état : props en entrée, JSX en sortie) ou `07-screens` (lit un store, garde un état). Non → la suite.
3. Ça **garde un état qui vit entre deux rendus** et que plusieurs écrans lisent ? → `06-stores`.
4. Ça **fait un effet** (hasard, horloge, stockage, vibration, réseau) ? → `04-functions-external`. Sinon, ça calcule → `03-functions-pure`.
5. Une **constante écrite dans le code** → `02-constants`. Un **type** → `01-types`.

Puis le dossier de premier niveau : propre à un seul jeu (ses mots, ses règles, sa distribution) → `01-game-<jeu>` ; utile à plus d'un jeu → `00-shared` ; la liste des jeux, le choix de l'écran, le montage → `99-app`.

## 1 bis. Ajouter un jeu

1. `src/01-game-<jeu>/02-constants/` : ses mots en `.json` (`wordsOf<Jeu>.json`), son nom et ses durées dans `rulesOf<Jeu>.ts`.
2. `src/01-game-<jeu>/03-functions-pure/roundOf<Jeu>.ts` : reçoit le nombre de joueurs et le hasard, rend une `Round` (cartes mélangées par `shuffle`, résumé, phases du chrono). Son test à côté, avec un hasard fixe (`() => 0.5`).
3. Une ligne dans `src/99-app/02-constants/gamesOfTable.ts`. Rien d'autre : les écrans de `00-shared` savent déjà tout afficher.
4. Un jeu a besoin d'un écran à lui ? D'abord vérifier qu'un composant de `00-shared/05-components` ne suffit pas ; sinon, ses cases `05` et `07` dans son dossier.

## 2. Vérifie l'import avant de l'écrire

Un groupe lit les groupes plus petits ; une case lit les cases plus petites et elle-même (`AGENTS.md`, « Le DAG strict »). Un import refusé veut dire : le code est au mauvais endroit, ou la donnée doit passer par un store ou des props.

## 3. Trouve le propriétaire de la donnée

Une seule question : qui possède déjà cette information ? Alors : ne la recopie pas (lis-la dans son store ou reçois-la en props) ; ne la modifie pas de l'extérieur (appelle l'action du store) ; ne stocke pas ce qui se déduit (le nombre de joueurs est la longueur de la liste).

## 4. Tranche un conflit

Priorité : compréhension (1) > carte (2) > propriétaire (3). Écris trois lignes à l'auteur :

```
Tension : <règle A> contre <règle B>, sur <le point précis>.
Options : (a) <option pure> — coût : … (b) <option lisible> — dette : …
Je recommande (x) parce que <une phrase>.
```

## 5. Les refus

Dis non, avec la raison et une meilleure option, devant : une abstraction, un générique ou une option de configuration ajoutés pour une gêne de lecture (la bonne correction est un renommage ou un découpage) ; un store fourre-tout ; un dossier `utils`, `helpers`, `common` ou `components` hors de sa case ; un jeu qui importe un autre jeu ; une nouvelle dépendance.

## 6. Le doute persiste

1. Dis le nom du fichier à voix haute : un enfant comprend-il ce qu'il contient ? Sinon le nom est le problème.
2. Cherche le jumeau : le même rôle existe-t-il déjà dans un autre jeu ? Alors il a la même case et le même nom.
3. Sinon, pose **une** question fermée à l'auteur. Ne devine jamais.

## Vérifier

`bun run verify`. `src/architecture.test.ts` prouve que le placement est légal.
