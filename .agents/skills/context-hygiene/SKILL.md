---
name: context-hygiene
description: Audits and fixes the AI documentation (AGENTS.md, README.md, skills) so it is true, not repeated, and cheap. On "is the doc up to date", "too much context", "it is written twice", "clean the doc", and after a change of tree, of file name or of rule.
---

# Documentation hygiene

Two poisons: a wrong doc (we code beside the truth with confidence) and a redundant doc (a rule written twice drifts). The code is the truth.

## Who owns what (one fact, one owner)

| Document | Read | Holds, and nothing else |
|---|---|---|
| `AGENTS.md` | every session, by every AI | the **law**: paths, slots, DAG, principles, naming, style, collaboration, build, the table of skills |
| `README.md` | by the author | the manual: install, run, use the app, verify. No code rule |
| a skill description | every session | when to trigger, in the author's words |
| `.agents/skills/*/SKILL.md` | on demand | a procedure: the files to touch, in order, the traps. `.claude/skills` is a link to this folder |

The law is never repeated in a procedure: the skill says "the law is in `AGENTS.md`" and applies it. The same fact in two files: delete the copy, point to the owner.

## Pass 1: the truth

```bash
grep -ohE '(src|\.agents)/[0-9A-Za-z_./-]+' AGENTS.md README.md .agents/skills/*/SKILL.md | sort -u | while read -r cited_path; do [ -e "$cited_path" ] || echo "DEAD PATH: $cited_path"; done
grep -nE '/Users/|~/' AGENTS.md README.md .agents/skills/*/SKILL.md
bun run verify
```

Then by eye: does the map of `AGENTS.md` match `find src -type f` (every file of `00_shared` named there)? Are the cited dependencies those of `package.json`? Do the cited commands exist in its `scripts`? Is "State" still true? Is every `.md` in English?

## Pass 2: zero repetition

Look for the same rule in two files (`grep -l "snake_case" AGENTS.md README.md .agents/skills/*/SKILL.md`). A word present everywhere is not a fault; the same rule explained twice is. Two skills that would trigger on the same sentence: separate their triggers or merge them.

## Pass 3: the cost

`AGENTS.md` loads every session: each line must change what the AI does. A line serving only a rare task goes into a skill. A sentence that explains instead of ordering shrinks into a command.

## Finish

One pass = one commit ("Refresh docs"). Never delete the author's knowledge without their approval: propose the cut in `❓ À TRANCHER`.
