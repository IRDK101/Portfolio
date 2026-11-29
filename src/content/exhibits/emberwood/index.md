---
title: Emberwood
tagline: A cooperative board game I co-designed, rebuilt for the browser with every rule enforced.
date: 2026-10
status: active
source: github
medium: [React, TypeScript, Vite, Vitest, Claude Code]
tags: [games, board games, rules engines]
private: true
hero: ./hero.png
heroAlt: An Emberwood game in progress. The hand-illustrated board shows forest paths, a river, a quarry and the four animal homes around the Emberwood Tree. A side panel shows the Fox's dice, hand of cards, the event deck and progress toward each habitat.
accent: "#1f4d35"
layout: standard
featured: false
draft: true
---

## The Piece

Emberwood is a cooperative board game about four animals (Fox, Owl, Beaver and Bear) repairing their forest before winter. Each animal has its own dice, abilities and special paths. Over ten events, the players have to restore every habitat and build every community project together.

This is the browser version: one to four people share a screen and take turns. It uses the real board and card art and enforces every rule, so nobody has to look anything up mid-game. It includes undo, autosave and the full rulebook.

## Why It Exists

The physical game is great at the table, but it's hard to get people together, and hard to rules-check fairly. A faithful digital version makes it easy to playtest balance changes and to teach the game to someone new.

## How It Was Made

This one ran on prompts written ahead of time: a kickoff file with one prompt per phase, and a `CLAUDE.md` of standing rules. The first rule was *never invent or guess a rule; stop and ask.* Phase 0 was no code at all. Claude Code summarized the game back in its own words and listed every edge case the rulebook didn't settle, each with a suggested default to accept or correct.

- The rules engine is pure TypeScript, separate from the interface, with 119 automated rules tests.
- A simulator plays hundreds of games with random legal moves to check that every one finishes cleanly.
- All card text, costs and the board map live in JSON, so the game can be rebalanced without touching code.

<!-- TODO (yours to write): add a "## What I Learned" section here, a sentence or two. -->

## Notes from the Curator

Online multiplayer is the optional next phase.
