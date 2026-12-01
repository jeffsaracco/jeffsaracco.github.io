jeffsaracco.com
====

Built with [Astro](https://astro.build/). Pushing to `master` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Add a post

Drop a Markdown file in `src/content/posts/`. The file name is the URL (`my-post.md` is served at `/my-post/`).

```markdown
---
title: My post
date: 2026-12-01
---

Text goes here.
```

## Add a game

Put a 630x500 cover (itch's cover image works) in `public/images/games/` and add an entry to `released` in `src/data/games.ts`. Projects that aren't out yet go in `workshop` in the same file.
