---
title: Geolearner
tagline: Map quizzes for learning where places are, from the 197 countries of the world down to Japan's prefectures.
date: 2026-10
status: active
source: github
medium: [React, TypeScript, Vite, TopoJSON, Claude Code]
tags: [learning, maps, games]
private: true
hero: ./hero.png
heroAlt: The Geolearner home page. A bold condensed headline reads "Geolearner" beside a slowly turning, politically coloured globe, above tabs for countries, states and capitals and a grid of quiz cards for the world and each continent.
gallery:
  - src: ./quiz.png
    caption: A "Find it" quiz on the map of Europe. A miss is marked in red, and the map shows where the place really was.
    alt: A Geolearner quiz asking the player to find Kosovo on a coloured map of Europe, with Kosovo highlighted in red after a miss.
  - src: ./mobile.png
    caption: The home page on a phone.
    alt: The Geolearner home page on a phone, with the headline above the globe and the quiz tabs.
accent: "#b0306a"
layout: wide
featured: false
draft: true
---

## The Piece

Geolearner is a map quiz with 43 quizzes: the world's 197 countries (whole, or one continent at a time), the 50 US states, and provinces and regions for 13 more countries. Every map can ask for names or capitals. You can either **find** the place on the map or **name** the highlighted one, and small typos and common alternative names are accepted.

Learning mode is for starting from zero. You meet six neighbouring places at a time, each with a fact card, and practise until you've found each one twice in a row. A progress map fills in as places go from new to mastered.

## Why It Exists

Most map quizzes test what you already know. I wanted one that teaches you, with borders you can actually see and tiny countries you can actually click.

## How It Was Made

It was built over two days. The first version had countries, states and capitals. The second day brought an atlas redesign with political colouring and a globe on the home page, 13 subdivision maps, names that appear on the map as you find places, hints, keyboard shortcuts, a colour-blind mode, and finally learning mode.

<!-- TODO (yours to write): add a "## What I Learned" section here, a sentence or two. -->
