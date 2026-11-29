---
description: Hang the current project (or a Claude artifact) as a new exhibit in the portfolio gallery
argument-hint: "[optional: https://claude.ai/... artifact URL]"
---

# /add-exhibit

You are adding a new exhibit to the user's museum-style portfolio ("The Gallery"). Work quickly and keep questions to a minimum.

Arguments: `$ARGUMENTS`

## 1. Find the gallery

Read `~/.claude/portfolio.json`. It looks like `{ "PORTFOLIO_PATH": "/abs/path/to/portfolio" }`.
- If the file is missing or the path doesn't exist, stop. Tell the user to run `scripts/install-commands.sh` from their portfolio clone.
- Read `PORTFOLIO_PATH/README.md` (the "Adding an exhibit by hand" and "Schema" sections) and `PORTFOLIO_PATH/src/content.config.ts`. The schema there is the source of truth.
- Run `git -C "$PORTFOLIO_PATH" pull --ff-only` so you're writing against the latest version. If it fails, tell the user and continue.

## 2. Decide which form you're in

**Artifact form**: `$ARGUMENTS` contains a `https://claude.ai/...` URL.
- Skip repo inspection.
- Ask the user what the artifact is (one question, which can be folded into the questions in step 3).
- `source: artifact`, `artifactUrl: <the URL>`.
- Remind the user that the link only works for visitors once the artifact is shared publicly.

**Project form** (no URL): inspect the current working directory:
- `README*`, `CLAUDE.md`, and the manifests (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, etc.). Use them for the stack and the "Medium" field.
- `git remote get-url origin`. If it's GitHub, try `gh repo view --json isPrivate,homepageUrl,description,repositoryTopics,createdAt,pushedAt` (if `gh` isn't available, assume public and ask about privacy in step 3).
- `git log --reverse --format='%ad %s' --date=format:%Y-%m | head -5` and `git log -15 --format='%ad %s' --date=short` for the date and the story.
- Look for a deployed URL: the `homepage` field in package.json, the repo homepage, a CNAME file, a Pages/Vercel/Netlify config, or links in the README.
- If there's also an artifact link in the README, use `source: both`.

## 3. Ask at most 3 quick questions (in one message)

1. **Tagline**: offer your draft one-liner and let them accept or rewrite it.
2. **Why did you build it?** (one or two sentences; this seeds "Why It Exists")
3. **Feature it in the lobby?** (y/n)

In artifact form, fold "what is it?" into question 1. Don't ask anything else. Make sensible calls for the rest (slug, tags, status, layout, accent).

## 4. Write the exhibit

Slug: kebab-case from the project name. It must not already exist in `PORTFOLIO_PATH/src/content/exhibits/`.

Create `PORTFOLIO_PATH/src/content/exhibits/<slug>/index.md` with:
- Frontmatter that matches the schema exactly. `date` is `YYYY-MM` (when it was made, from the first commit or ask). `private: true` and **no** `repo` field for private repos. Write a real `heroAlt` that describes what the image shows.
- Wall text sections, using only the ones you have material for: `## The Piece`, `## Why It Exists`, `## How It Was Made` (draw on CLAUDE.md and the commit history: notable decisions, turning points, any interesting prompts), `## What I Learned`, `## Notes from the Curator`. Write plainly, without hype. For private repos, include no code excerpts.

Images:
- If there's a live URL (or a public artifact), run from PORTFOLIO_PATH: `node scripts/capture.mjs <url> <slug>`. That writes `hero.png` and `mobile.png`. Add `mobile.png` to `gallery` with a caption and alt text.
- Look at the captured `hero.png`. If it's a login page, blank, or an error, delete it and fall back to the placeholder.
- Otherwise run `node scripts/placeholder.mjs <slug>` for a typographic plate (the frontmatter must exist first).

## 5. Validate, summarize, and ask before publishing

- Run `npm run build` in PORTFOLIO_PATH. If it fails, fix the frontmatter and rebuild until it passes.
- Show the user: the slug, the frontmatter, a short excerpt of the wall text, which images were made, and the URL it will have (`https://irdk101.github.io/Portfolio/exhibits/<slug>/`, or read `site` and `base` from `astro.config.mjs`).
- **Ask before committing and pushing.** On yes: `git add src/content/exhibits/<slug> && git commit -m "Add exhibit: <title>" && git push`. Pushing to `main` deploys automatically.
