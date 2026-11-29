# The Gallery

A museum-style portfolio. Every project gets a room of its own, the lobby hangs the whole collection, and you can walk from room to room.

**Live:** https://irdk101.github.io/Portfolio/

Built with Astro (static, no tracking), plain CSS, and Content Collections. Each exhibit is a folder.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321/Portfolio/ (drafts are visible here)
npm run build      # type-check + build into dist/ (fails on invalid frontmatter)
npm run preview    # serve the built site
```

## Adding an exhibit by hand

1. Create a folder: `src/content/exhibits/<slug>/`. The folder name becomes the URL: `/exhibits/<slug>/`.
2. Add images to that folder: a `hero.png` and any extra plates.
   - Have a live URL? Run `npm run capture -- <url> <slug>` to save `hero.png` (1600×1000) and `mobile.png`.
   - Nothing to capture? Write `index.md` first, then run `npm run placeholder -- <slug>` for a typographic plate.
3. Write `index.md`:

```markdown
---
title: Specimen Atlas
tagline: A flashcard field guide that learns which ferns you keep confusing.
date: 2026-10                 # YYYY-MM, when it was made
status: active                # active | complete | archived | experiment
source: github                # github | artifact | both
medium: [TypeScript, React]   # shown as "Medium: TypeScript, React"
tags: [learning, tools]
repo: https://github.com/IRDK101/specimen-atlas   # omit for private repos
private: false                # true shows "Private Collection" and hides source links
liveUrl: https://example.com  # optional
artifactUrl: https://claude.ai/...                # required when source is artifact/both
embed: false                  # true adds an "Enter the exhibit" modal for the artifact
hero: ./hero.png
heroAlt: Describe what the hero image shows.      # required
gallery:                      # optional extra plates
  - src: ./mobile.png
    caption: The same deck on a phone.
    alt: Optional, defaults to the caption.
accent: "#2f5a3e"             # optional, used sparingly: a rule, a mark, a hover line
layout: standard              # standard | wide | immersive
featured: false               # true shows it in the lobby's Featured row (first 3)
order: 1                      # optional manual sort; ordered exhibits come first
draft: false                  # true hides it from the live site (still visible in dev)
---

## The Piece
## Why It Exists
## How It Was Made
## What I Learned
## Notes from the Curator
```

All wall-text sections are optional. Use the ones you have something to say in.

**A custom display:** put an `Exhibit.astro` file in the exhibit folder and it replaces the framed hero image on that room's page. It receives `exhibit` (the collection entry) as a prop. See `src/content/exhibits/sample-tide-clock/Exhibit.astro`.

**Claude artifacts** are private until you share them. A visitor can only open an artifact link after you've shared that artifact publicly.

## The Claude Code commands

`/add-exhibit` and `/update-exhibit` are user-level commands, so they work from inside any project folder. Install them once per computer, from your clone of this repo:

```bash
bash scripts/install-commands.sh
```

This copies `claude-commands/*.md` to `~/.claude/commands/`, writes `~/.claude/portfolio.json` with this clone's path, and installs Playwright's Chromium for screenshots. Run it again after you pull changes to the commands.

- **`/add-exhibit`**: run it inside a project. It reads the README, manifests, CLAUDE.md and git history, asks up to 3 questions (tagline, why you built it, featured or not), writes the exhibit, captures screenshots if there's a live URL, runs the build, and asks before it commits and pushes.
- **`/add-exhibit https://claude.ai/...`**: does the same for an artifact. It skips repo inspection, asks what the artifact is, and screenshots it if it can.
- **`/update-exhibit <slug>`**: pulls in recent commits, a new URL, or fresh screenshots. It updates frontmatter facts and appends a dated note. It never rewrites your wall text.

## How deploys work

Every push to `main` runs `.github/workflows/deploy.yml`. That workflow runs `npm ci`, then `npm run build`, then publishes `dist/` to GitHub Pages. If any exhibit's frontmatter is invalid, the build fails and nothing deploys. The Actions log names the file and field.

One-time setup: **Settings → Pages → Source: GitHub Actions**.

**Changing the URL:** `site` and `base` live in `astro.config.mjs`. If the repo is renamed to `IRDK101.github.io`, set `BASE = '/'`. Nothing else changes.

## Project layout

```
src/
  content/exhibits/<slug>/   index.md + images (+ optional Exhibit.astro)
  content.config.ts          the schema (Zod), the source of truth for frontmatter
  site.config.ts             your name, statement, links
  styles/tokens.css          the design system: colors, type, space, motion
  styles/global.css
  components/                Frame, Placard, ExhibitCard, Plates (lightbox), CopyLink, ArtifactEmbed…
  pages/
    index.astro              the Lobby
    exhibits/[slug].astro    a room
    index/index.astro        /index, the dense catalogue
    about.astro, 404.astro
    og/[slug].png.ts         Open Graph cards, generated at build time
    rss.xml.ts               feed of new exhibits
scripts/
  capture.mjs                Playwright screenshots
  placeholder.mjs            typographic placeholder plates
  lib/plates.mjs             shared renderer (also draws the OG cards)
  install-commands.sh
claude-commands/             the slash commands (installed into ~/.claude/commands)
```

## Decisions

Calls I made where the brief left room. Change any of them freely.

- **URL is `irdk101.github.io/Portfolio/`.** The repo is `Portfolio`, and Pages paths are case-sensitive, so the site uses base path `/Portfolio`. All internal links go through `href()` in `src/lib/paths.ts`, so changing the base is a one-line edit.
- **Fonts:** *Newsreader* for display (a refined text serif, served as three static cuts, ~70 KB) and *Instrument Sans* for body and placard labels. Both are self-hosted through Fontsource and bundled at build time. The variable Newsreader file (~280 KB) cost about 10 Lighthouse performance points, so I switched to the static cuts.
- **Placard labels** are uppercase with wide tracking rather than true small caps, because neither font ships real small caps and faked ones look smudgy.
- **`heroAlt` is a required field** in the schema (the brief's `hero: image` has nowhere to put alt text). A missing alt fails the build with a message saying what to add. Gallery plates use `alt`, which falls back to the caption.
- **`draft: true`** hides an exhibit from production builds, the sitemap, the feed and OG generation. It stays visible in `npm run dev` with a "Draft" badge. To preview a production build with drafts, run `SHOW_DRAFTS=1 npm run build`.
- **Schema cross-checks:** `private: true` with a `repo` URL is an error (so a private repo can't leak its URL). `source: artifact|both` without `artifactUrl` is an error. Unknown fields are errors too, which catches typos like `feature:`.
- **`Exhibit.astro` replaces the hero frame** (the "center" of the room). The placard, wall text, plates and room navigation stay, so a custom room still reads like the rest of the museum.
- **Artifact embeds are opt-in** (`embed: true`). The "Enter the exhibit" button opens a modal iframe, and the placard's "Open Artifact" link is always there, so the embed is never the only way in.
- **Interactivity is a few small scripts, not framework islands:** the lightbox, filters, theme toggle, copy-link and embed are plain `<script>`s, so the site ships no UI framework. With JavaScript off, plates link to the full image and the filter bar hides itself.
- **Filters** state is kept in the URL (`/?tag=games`), so a filtered lobby can be shared. The "Filed under" tags on each room link to that filtered view.
- **Sorting:** exhibits with an `order` come first, then newest by `date`. The same order drives Previous / Next Room, and the last room leads back to the lobby. The catalogue (`/index`) is always newest first.
- **Layouts:** *standard* puts the picture left and the placard right, sticky on desktop. *Wide* runs the picture across the wall with the placard below, and takes two bays in the lobby grid. *Immersive* places the picture full-bleed on a deeper wall.
- **Motion:** a slow fade and lift as a room's contents appear, plus the browser's View Transitions between pages (hero and title morph from lobby card to room). The fade starts at 2% opacity rather than 0 so paint metrics aren't delayed. Everything is off under `prefers-reduced-motion`.
- **CSS is inlined** into each page (`build.inlineStylesheets: 'always'`). It's small, and inlining removes render-blocking requests.
- **Theme:** follows `prefers-color-scheme`, and the toggle in the header remembers your choice in `localStorage`.
- **The sample exhibits** (`sample-*`) are placeholders that show off each layout. Delete their folders when real exhibits arrive.
