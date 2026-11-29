---
title: Pong Zimulator
tagline: Paddle pong exactly as it's played in our basement, with my friends as pixel-art players, an Elo ladder, and online matches.
date: 2026-10
status: active
source: github
medium: [TypeScript, Vite, Canvas 2D, Firebase, Vitest, Claude Code]
tags: [games, multiplayer, pixel art]
repo: https://github.com/IRDK101/Pong-Ladder
liveUrl: https://irdk101.github.io/Pong-Ladder/
hero: ./hero.png
heroAlt: Pong Zimulator's home screen. The pixel-art title sits on the left over a dim basement scene with a player at the table, and a menu on the right offers Quick Match, Draft Match and Online Match.
gallery:
  - src: ./mobile.png
    caption: On a phone held sideways, with touch controls added in v2.10.
    alt: The Pong Zimulator home screen on a phone in landscape, with the same title and match menu.
accent: "#b8862b"
layout: immersive
featured: true
draft: true
---

## The Piece

Pong Zimulator is a browser game of paddle pong played two against two: no net, a ski lying across the middle, and cups of water at each end that go from full to half to gone. My friends are the playable characters, each with stats, a hitting style and a hand-drawn pixel sprite. Every match feeds a career page, XP and levels, achievements, and an Elo ladder.

You can play on one keyboard, against the computer at three difficulty levels, or online against an approved player. There's even a moon mode with lunar gravity and spacesuits.

## Why It Exists

The game we play has a lot of house rules: three table misses on a serve cost half a cup, "low hits" are called against the hitter, and every call is about who serves next. I wanted a version that knew all of them, kept score fairly, and remembered who actually wins.

## How It Was Made

It started from a long design spec, `DESIGN.md`, which set one standing order for Claude Code: *if any rule is ambiguous or seems to conflict with another, stop and ask rather than guessing.* We built it in phases, and none started until the previous one was playable and its tests passed:

1. **Rules and physics.** A pure rules engine with no rendering. Ball height drives bounces, cup hits versus sinks, and the low-hit rule. Hitting and serving are timed.
2. **Characters.** Stats, styles and sprites, a character editor, and a snake draft.
3. **Progress.** Careers derived from saved match logs, plus levels, rewards, Elo and achievements.

Keeping the rules engine free of the screen paid off later. Adding a computer opponent, and then online play through Firebase, didn't mean rewriting a single rule. After that came a month of playtest-driven updates, from v2.01 to v2.19: a 3D-style view from behind your team's shoulders, phone controls, sound, and a redesigned home screen.

<!-- TODO (yours to write): add a "## What I Learned" section here, a sentence or two. -->

## Notes from the Curator

There are 87 commits so far, and it's still being played and tuned. Open `/#debug` on the live site to see the scripting hooks used for automated checks.
