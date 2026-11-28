---
title: Specimen Atlas
tagline: A flashcard field guide that learns which ferns you keep confusing.
date: 2026-10
status: active
source: github
medium: [TypeScript, React, Vite, Claude Code]
tags: [learning, tools, sample]
repo: https://example.com/sample-repo
liveUrl: https://example.com/
hero: ./hero.png
heroAlt: Specimen Atlas quiz screen. A line drawing of a sword fern sits beside three answer choices, with "Polystichum munitum" marked correct.
gallery:
  - src: ./mobile.png
    caption: The same deck on a phone, where most of the studying happens.
    alt: Specimen Atlas on a narrow phone screen, with the fern drawing above the answer list.
accent: "#2f5a3e"
layout: standard
featured: true
---

> This is a sample exhibit with placeholder content. It shows how a standard room looks, and it will be replaced by real work.

## The Piece

Specimen Atlas is a spaced-repetition deck for plant identification. Each card shows a drawing and asks for the species. Wrong answers come back sooner, and the ones you confuse with each other get paired on purpose.

## Why It Exists

Most flashcard tools treat every mistake the same. Telling two ferns apart is a different skill from remembering either one, so the deck tracks *confusions* as well as misses.

## How It Was Made

It started as a single prompt asking for "a quiz that remembers what I mix up." The turning point came when Claude Code suggested storing a confusion matrix in place of per-card scores. That one decision shaped the scheduler, the review screen and the data model.

- Built with Vite and React. State lives in `localStorage`.
- The drawings are hand-traced SVGs, so each one stays small.

## What I Learned

Small data models beat clever algorithms. Once the confusion matrix existed, the "smart" scheduling took about forty lines.

## Notes from the Curator

The fern deck is the most complete. Mosses are still a work in progress.
