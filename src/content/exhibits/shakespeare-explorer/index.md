---
title: Shakespeare Explorer
tagline: A free reading companion to all 38 plays, covering every line, every part, the speeches worth knowing, and tools for directors cutting a script.
date: 2026-11
status: complete
source: github
medium: [JavaScript, HTML, JSON, Claude Code]
tags: [learning, literature, reference]
repo: https://github.com/IRDK101/Shakespeare-Explorer
liveUrl: https://irdk101.github.io/Shakespeare-Explorer/
hero: ./hero.png
heroAlt: The Shakespeare Explorer home page. A large serif headline reads "The Complete Plays of William Shakespeare" above counts of 38 plays, 1,402 speaking parts and 107,665 lines, a line of the day, and a list of plays.
gallery:
  - src: ./mobile.png
    caption: The same front page on a phone.
    alt: Shakespeare Explorer on a phone, with the headline and play counts stacked in one column.
accent: "#a3241c"
layout: standard
featured: true
draft: true
---

## The Piece

Shakespeare Explorer covers all 38 plays, with 1,402 speaking parts and 107,665 lines. Every line and every part can be searched. Each play has scene summaries, essays on its themes, analysed speeches, and a guide to where to watch it. There's an introduction for newcomers, and the "Analyse your cut" tool lets a director see what their trimmed script does to each character.

## Why It Exists

Most Shakespeare sites are either the bare text or a wall of ads. I wanted one place that was good for both first-time readers and people staging a play.

## How It Was Made

The published site is static HTML, JavaScript and JSON, with no build step. It's generated from a separate private working repository where the texts are processed and the commentary is written, so the public repository holds only the finished site.

The play texts are the PlayShakespeare.com edition, used under the GNU Free Documentation License.

<!-- TODO (yours to write): add a "## What I Learned" section here, a sentence or two. -->
