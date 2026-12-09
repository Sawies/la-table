---
name: hygiene-contexte
description: Audite et corrige la documentation des IA (AGENTS.md, README.md, skills) : vraie, sans redite, peu coûteuse. Sur « la doc est à jour ? », « trop de contexte », « c'est écrit deux fois », « nettoie la doc », et après un changement d'arborescence, de nom de fichier ou de règle.
---

# Hygiène de la documentation

Deux poisons : une doc fausse (on code à côté avec confiance) et une doc redondante (la règle écrite deux fois dérive). Le code est la vérité.

## Qui possède quoi (un fait, un seul propriétaire)

| Document | Lu | Contient, et rien d'autre |
|---|---|---|
| `AGENTS.md` | à chaque session, par toutes les IA | la **loi** : chemins, cases, DAG, principes, nommage, style, collaboration, build, table des skills |
| `CLAUDE.md` | par Claude Code | une seule ligne : `@AGENTS.md`. Rien d'autre, jamais |
| `README.md` | par l'auteur | le manuel : installer, lancer, se servir de l'app, vérifier. Aucune règle de code |
| description d'une skill | à chaque session | quand se déclencher, dans les mots de l'auteur |
| `.agents/skills/*/SKILL.md` | à la demande | une procédure : les fichiers à toucher, dans l'ordre, les pièges. `.claude/skills` est un lien vers ce dossier |

La loi ne se répète jamais dans une procédure : la skill dit « la loi est dans `AGENTS.md` » et l'applique. Un même fait dans deux fichiers : supprime la copie, pointe vers le propriétaire.

## Passe 1 : la vérité

```bash
grep -ohE '(src|\.agents)/[0-9A-Za-z_./-]+' AGENTS.md README.md .agents/skills/*/SKILL.md | sort -u | while read -r cited_path; do [ -e "$cited_path" ] || echo "CHEMIN MORT : $cited_path"; done
grep -nE '/Users/|~/' AGENTS.md README.md .agents/skills/*/SKILL.md
bun run verify
```

Puis à l'œil : l'arbre de `AGENTS.md` correspond-il à `find src -type d` ? Les dépendances citées sont-elles celles de `package.json` ? Les commandes citées existent-elles dans ses `scripts` ? « L'état » est-il encore vrai ?

## Passe 2 : zéro redite

Cherche la même règle dans deux fichiers (`grep -l "kebab-case" AGENTS.md README.md .agents/skills/*/SKILL.md`). Un mot présent partout n'est pas fautif ; la même règle expliquée deux fois l'est. Deux skills qui se déclencheraient sur la même phrase : sépare leurs déclencheurs ou fusionne-les.

## Passe 3 : le coût

`AGENTS.md` se charge à chaque session : chaque ligne doit changer ce que l'IA fait. Une ligne qui ne sert qu'une tâche rare part dans une skill. Une phrase qui explique au lieu d'ordonner se raccourcit en commandement.

## Finir

Une passe = un commit (« Doc remise à jour »). Ne supprime jamais un savoir de l'auteur sans son accord : propose la coupe dans `❓ À TRANCHER`.
