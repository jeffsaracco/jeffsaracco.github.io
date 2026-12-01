# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro, static output, deployed to GitHub Pages at jeffsaracco.com (CNAME). Replaces the Hexo setup (Hexo sources live on the `hexo` branch; `master` holds generated output). Posts stay Markdown files; adding one is dropping in a `.md` and pushing.

## Users

- People who want to know who Jeff is: friends, colleagues, people who found one of his games and want the person behind it.
- Players arriving from or heading to itch.io, looking for his other games.
- Occasional readers landing on an old post from search (the 2014 Rails/Heroku posts, the git trees post, the donut recipe).

## Product Purpose

Jeff Saracco's personal site. It moves from a seldom-updated blog to a page about him: he makes games, works at GitHub, and writes now and then. Success: a visitor leaves knowing who Jeff is and with a path to play his games on itch.

## Positioning

A real person's hobby game output, not a studio pitch. The games are small, specific and personal (a slug with a sword, a crab racing the tide, a guy shoveling snow with his dog). The site should feel like the same hand made it.

## Operating Context

- Games are published on itch.io under the name Occaras: https://occaras.itch.io
- Most games are built in Godot; Jack Go is a native Mac/iPad app.
- Jeff lives in Ithaca, NY (public on his GitHub profile); one game (Ithaca Falls) is set there.

## Capabilities and Constraints

- Must keep every existing post reachable at its current URL (`/<slug>/`), plus `/about/` and `/archives/` paths or sensible redirects.
- No source repo for in-progress games is public; the workshop list carries no links except where a page is public.
- Old Google Analytics (UA-17462061-1) is dead; whether to add any analytics is undecided.

## Brand Commitments

- Name on the site: Jeff Saracco. Occaras is named as where the games are published, not as a studio brand.
- Mentions that he works at GitHub as a Staff Engineering Manager.

## Evidence on Hand

- Released games (itch.io, with cover art at 315x250):
  - Dungeon Slug — "A sword-wielding slug fights through waves of blobs, knights, wizards, jesters and kings." https://occaras.itch.io/dungeon-slug (Action)
  - Shifting Tides — "Crabs can swim. This one would rather not. Beat the tide home to the sandcastle, one step at a time." https://occaras.itch.io/shifting-tides (Puzzle; source public at github.com/Occaras/shifting-tides)
  - A guy and a shovel — "Mama's car is snowed in. Grab a shovel, bring the dog, and dig out the whole neighborhood one scoop at a time." https://occaras.itch.io/a-guy-and-a-shovel (Simulation)
- In progress (private repos, descriptions from their READMEs): Jack Go (Go practice app for Mac and iPad, KataGo inside), Wasteland Warriors (top-down multiplayer shooter), Pixel Dragon Slayer (tower-defense auto-battler), Ithaca Falls (Rooty the rutabaga climbs Ithaca's waterfalls), Troll Your Friends (troll platformer with a level editor), Hot Dog Man (platformer), Soup for the Ambassadors (soup-serving game), Family Quiz (party trivia, phones as buzzers), Quick Draw.
- Posts (Markdown on `hexo` branch, `source/_posts/`): Ruby on Rails polymorphic user model with devise (2014-06-26), Running Heroku shell commands from a Rake task (2014-06-27), On Code Cleanliness and Readability (2014-10-09, originally on the Intridea blog), Happy (git) Trees (2014-12-04, originally Intridea), Improvements to BigVimbox.com (2015-09-29), Homemade Glazed Donuts (2020-04-20).
- About page is currently empty. No photo of Jeff on hand; none to be invented.
- No testimonials, press, download counts or ratings; none to be invented.

## Product Principles

1. The person first, then the games, then the writing.
2. Every game links out to where it can be played.
3. Old content keeps working; nothing published disappears.
4. Adding a post or a game should take minutes, not a redesign.
