---
description: Refresh an existing gallery exhibit with recent changes (commits, screenshots) without touching hand-written wall text
argument-hint: "<slug>"
---

# /update-exhibit

Refresh the exhibit `$ARGUMENTS` in the user's portfolio gallery.

## 1. Find it

- Read `PORTFOLIO_PATH` from `~/.claude/portfolio.json`. If it's missing, tell the user to run `scripts/install-commands.sh`.
- Run `git -C "$PORTFOLIO_PATH" pull --ff-only`.
- If no slug was given, list the folders in `PORTFOLIO_PATH/src/content/exhibits/` and ask which one.
- Read `PORTFOLIO_PATH/src/content/exhibits/<slug>/index.md` and `src/content.config.ts`.

## 2. Gather what changed

Run this from the project's own folder (the current directory), if it's the right project. Otherwise ask the user where it lives.
- `git log --since=<the exhibit file's last commit date> --format='%ad %s' --date=short`. Get that date with `git -C "$PORTFOLIO_PATH" log -1 --format=%ad --date=short -- src/content/exhibits/<slug>`.
- Check for a new or changed deployed URL, new stack items for `medium`, and whether the status should change (for example, active to complete).

## 3. Update, conservatively

**Never rewrite or delete the user's existing wall text.** You may only:
- Update frontmatter facts: `medium`, `liveUrl`, `status`, `tags`, `repo`/`private` (only if visibility changed), and `artifactUrl`. Don't change `title`, `tagline`, `featured`, `order`, or `accent` unless asked.
- Append a dated entry under a `## Notes from the Curator` section (create it at the end if missing), such as `**Update, 2026-12:** Added multiplayer and moved to Vite 7.` Keep it to two or three sentences, drawn from the commits.
- Refresh screenshots if there's a live URL: `node scripts/capture.mjs <url> <slug>` (this overwrites `hero.png` and `mobile.png`). Check the new hero visually first. If it's worse (a login wall, blank, or broken), restore the old one with `git checkout -- <file>`.
- Update `heroAlt` if the new screenshot shows something different.

## 4. Validate and ask

- Run `npm run build` in PORTFOLIO_PATH and fix any schema errors.
- Show a short diff summary: frontmatter changes, the appended note, and which images changed.
- **Ask before committing and pushing.** On yes: `git commit -m "Update exhibit: <title>"` and `git push`.
