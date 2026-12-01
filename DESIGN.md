---
name: Jeff Saracco
description: A gorge trailhead in an Ithaca state park, with painted park signs and blazed trail stops leading to the games and the writing.
colors:
  wood: "#5b3a23"
  wood-dark: "#432a19"
  blaze-yellow: "#e8b931"
  blaze-blue: "#5b95db"
  blaze-white: "#f4f3ec"
  ground: "#1f3a2b"
  ground-text: "#dfe6da"
  ground-muted: "#a9bba9"
  title-white: "#ffffff"
  trail-dash: "rgb(201 185 138 / 0.35)"
  routed: "#f1e5c3"
  routed-muted: "#d8c9a2"
  paper: "#eef0e7"
  ink: "#1c2a21"
  ink-muted: "#4b5a50"
  link-on-paper: "#22578f"
typography:
  display:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 1.8rem + 5.2vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.6vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1
  title:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1
  sign-text:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 500
    lineHeight: 1.45
  label:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1
  caption:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1
  body:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  reading:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  list-title:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1.3
  code:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sign: "10px"
  arm: "6px"
  sheet: "4px"
  notice: "3px"
  blaze: "2px"
spacing:
  gutter: "clamp(1rem, 0.4rem + 3vw, 3rem)"
  measure: "68ch"
  wrap: "76rem"
  trail-indent: "3.6rem"
components:
  sign-board:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.routed}"
    rounded: "{rounded.sign}"
    padding: "clamp(1.5rem, 4vw, 3.25rem)"
  finger-post-arm:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.routed}"
    typography: "{typography.label}"
    rounded: "{rounded.arm}"
    padding: "0.55rem 2.4rem 0.45rem 1.1rem"
    height: "3.1rem"
  section-plank:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.routed}"
    typography: "{typography.title}"
    rounded: "{rounded.sign}"
    padding: "0.75rem 1.5rem 0.65rem 0.825rem"
  blaze-games:
    backgroundColor: "{colors.blaze-yellow}"
    rounded: "{rounded.blaze}"
    width: "0.7rem"
    height: "1.4rem"
  blaze-main-trail:
    backgroundColor: "{colors.blaze-white}"
    rounded: "{rounded.blaze}"
    width: "0.7rem"
    height: "1.4rem"
  blaze-writing:
    backgroundColor: "{colors.blaze-blue}"
    rounded: "{rounded.blaze}"
    width: "0.7rem"
    height: "1.4rem"
  play-link:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.routed}"
    typography: "{typography.label}"
    rounded: "{rounded.sign}"
    padding: "0.75rem 1.1rem 0.65rem"
  cover-notice:
    backgroundColor: "{colors.routed}"
    rounded: "{rounded.notice}"
    padding: "clamp(0.4rem, 1vw, 0.65rem)"
  post-row:
    textColor: "{colors.ground-text}"
    typography: "{typography.list-title}"
    padding: "0.85rem 0"
  reading-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.reading}"
    rounded: "{rounded.sheet}"
    padding: "clamp(1.5rem, 5vw, 3.5rem)"
    width: "48rem"
  home-marker:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.routed}"
    rounded: "{rounded.sign}"
    padding: "0.6rem 1.1rem 0.5rem 0.9rem"
---

# Design System: Jeff Saracco

## Overview

**Creative North Star: "The Gorge Trailhead"**

The site is a trailhead in an Ithaca state park. A big painted park sign introduces Jeff, a finger-post beside it points to the destinations, and a dashed white trail runs down the left edge, past a painted blaze at each stop, to the writing and the end of the trail. Wayfinding is the whole metaphor. Section headings are small sign planks nailed at the trail edge, game covers are posted notices on cream backing, and posts are read on a plain sheet of light paper laid on the green ground.

Paint is the material. Boards are flat painted brown with cream lettering. They have no wood grain, emboss, bevel or carved texture: a finish review rejected the CSS wood imitation, and routed (carved) lettering is a ceiling the build has not reached. The reading sheet is plain paper with no map character yet. Depth comes only from a soft drop shadow under each object, so the signs look set on the ground, not lit as interface panels.

The page is calm. One thing moves on load (the trail draws down from the sign), one thing reacts on hover (a stop's blaze repaints), and the rest only changes underline weight. Density is low and the column is generous, so it reads like a walk with stops rather than a grid of equal cards.

**Key Characteristics:**
- Hemlock-green ground under every page; brown painted boards with cream lettering for every sign-like element.
- Painted trail blazes as section wayfinding: yellow for games, white for the main trail, blue for writing.
- One dashed vertical trail line linking the stops on the homepage.
- Overpass (a Highway Gothic relative) for every sign; Source Serif 4 for reading.
- Flat paint plus soft ground shadows; no simulated material texture.
- Motion limited to the trail draw on load and the blaze repaint on hover.

## Colors

A hemlock forest palette: deep green ground, warm brown paint, cream lettering, and three trail-blaze paints.

### Primary
- **Painted Sign Brown** (wood): the face of every board, including the trailhead sign, finger-post arms, section planks, the play link, the home marker on inner pages and the end-of-trail sign.
- **Post Brown** (wood-dark): the upright of the finger-post, one shade darker than the arms it holds.

### Secondary
- **Trail Yellow** (blaze-yellow): the games blaze. It is also the general accent on boards (finger-post counts, external-link arrows, the play arrow, the genre line under each game title), the focus ring and the text-selection colour.

### Tertiary
- **Writing Blue** (blaze-blue): the writing blaze, on the Writing plank, the writing index and each post's date line. A 70% tint underlines post titles in the list.
- **Main Trail White** (blaze-white): the main-trail blaze, used on "Still being built" and the end-of-trail sign, and the paint of the dashed trail line.

### Neutral
- **Hemlock Ground** (ground): the page background everywhere, and the theme colour.
- **Mist Text** (ground-text): body text on the ground.
- **Lichen Muted** (ground-muted): secondary text on the ground (workshop notes, list years, footer copyright, section notes).
- **Bright Title White** (title-white): game titles, workshop project names and hovered post titles, which sit a step brighter than body text.
- **Trail Dash** (trail-dash): the 1px dashed divider between rows in the post list and the workshop list.
- **Sign Cream** (routed): lettering on boards, the cover-notice backing, and the skip link.
- **Faded Cream** (routed-muted): secondary lettering on boards (the bio, the 404 message).
- **Reading Paper** (paper): the post reading sheet.
- **Forest Ink** (ink), **Muted Ink** (ink-muted), **Paper Link Blue** (link-on-paper): text, meta and blockquotes, and links on the reading sheet.

### Named Rules
**The Blaze Code Rule.** A blaze's paint names its section: yellow for games, white for the main trail, work still being built and the end of the trail, blue for writing. Give every new section a blaze in one of these three paints. The code applies to the blaze rectangle only; yellow stays free to accent boards, focus and selection.

**The Paint On Ground Rule.** Signs are brown with cream lettering, the ground is hemlock green, and long reading happens on light paper. Don't set long-form text directly on brown boards.

## Typography

**Display Font:** Overpass Variable (with Overpass, Helvetica Neue, Arial)
**Body Font:** Source Serif 4 Variable (with Source Serif 4, Georgia)
**Label/Mono Font:** ui-monospace stack for code in posts only

**Character:** Overpass descends from the Highway Gothic lettering on park and road signs, so headings and every board read as signage. Source Serif 4 carries the reading voice: post bodies, game blurbs and post titles in lists.

### Hierarchy
- **Display** (800, clamped 3rem to 6rem, 0.95): the name on the trailhead sign only.
- **Headline** (800, clamped 2.25rem to 3.5rem, 1 to 1.05): game titles at each stop, the post title on the sheet, and the 404 sign.
- **Title** (800, 1.75rem, 1): section planks (Games, Still being built, Writing).
- **Sign text** (500, 1.3rem, 1.45): running text on a board, such as the bio and the 404 message, capped near 34ch.
- **Body** (Source Serif 400, 1.0625rem, 1.6): default text on the ground; game blurbs step up to 1.3rem at 1.5.
- **Reading** (Source Serif 400, 1.125rem, 1.7): post prose on the sheet, at most 68ch per line. In-post headings switch to Overpass 800 at 1.6rem and 1.3rem.
- **List title** (Source Serif 600, 1.3rem, 1.3): post titles in the writing list.
- **Label** (Overpass 700, 1.0625rem, 1, sentence case): finger-post arms, the play link, header and footer navigation.
- **Caption** (Overpass 600, 0.875rem, 1): dates and years, with tabular numerals.

### Named Rules
**The Sign Face Rule.** Everything painted on a board, and every heading, is set in Overpass. Source Serif appears only where someone reads continuous text or titles of things to read.

## Layout

A single 76rem wrap with a fluid gutter (clamped from 1rem to 3rem, respecting safe-area insets) holds every page. On the homepage the trailhead is a two-column grid: the sign takes the flexible column, and the finger-post takes 15rem to 21rem. Below it, the trail line runs down the left side, and each section is indented 3.6rem from it (2.6rem under 30rem). Section planks hang back over the line by the same amount, so the blaze on each plank sits on the trail.

Game stops are two-column rows (cover at 1.15fr, text at 1fr) with large vertical gaps (clamped 2.5rem to 4.5rem). The workshop list is an auto-fill grid of 19rem minimum columns, capped at 60rem. The post list is a single column capped at 52rem. On post pages the reading sheet is a centred 48rem column.

Under 46rem the trailhead and stops stack to one column, and the finger-post narrows to 19rem. Under 40rem the footer copyright drops to its own line. Under 30rem the trail indent tightens.

## Elevation & Depth

The system is flat paint lifted by soft, warm-neutral ground shadows. A shadow means "this object stands on the ground". It never means a state change, and nothing gains or loses a shadow on hover. Larger objects cast deeper, softer shadows.

### Shadow Vocabulary
- **Board shadow** (`box-shadow: 0 6px 16px rgb(0 0 0 / 0.32)`): every board, including the sign, the arms, planks, the play link, the home marker and the end sign.
- **Post shadow** (`box-shadow: 0 6px 14px rgb(0 0 0 / 0.35)`): the finger-post upright.
- **Notice shadow** (`box-shadow: 0 10px 24px rgb(0 0 0 / 0.4)`): game covers on their cream backing.
- **Sheet shadow** (`box-shadow: 0 14px 30px rgb(0 0 0 / 0.35)`): the reading sheet.
- **Blaze shadow** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.4)`): the thin edge under a painted blaze.

### Named Rules
**The Standing Object Rule.** Shadows are cast by things that stand in the scene (boards, notices, the sheet, blazes) and stay constant. Text, rows and the trail line cast none.

## Shapes

The trailhead sign, planks and small boards are gently rounded (10px). Finger-post arms are rounded on the post side (6px) and cut to a pointed arrow tip on the other, with the point 1.3rem deep. The post upright has a 4px cap. The reading sheet has 4px corners, notices and images 3px, and blazes are near-square rectangles with 2px corners in a 1:2 ratio, like the 2x6 paint mark on a tree.

The trailhead sign and the 404 sign carry an inset cream rule, a 2px line at 50% opacity set 10px in from the edge, in the manner of a park sign's border stripe. Dashed lines are part of the world: the trail line (6px wide, 18px paint with 12px gaps) and the 1px row dividers.

## Components

### Trailhead Sign
Flat brown board with the inset cream rule, holding the beard emblem in cream, the display name and the bio in sign text. The 404 page reuses it as "Trail closed".

### Finger-Post Navigation
- **Shape:** arrow-tipped arms (6px on the post side) mounted on a darker upright; even arms are offset 0.6rem, like boards nailed at slightly different points.
- **Content:** destination label on the left. The right shows a count in Trail Yellow with tabular numerals, or a yellow outward arrow (inline SVG) for external sites.
- **Hover / Focus:** the label underlines; focus shows the global yellow ring.

### Section Plank
A small brown board holding a blaze and a Title-size heading, hung back over the trail line. On the writing index it serves as the page heading.

### Trail Blaze
A painted 2px-cornered rectangle (0.7rem by 1.4rem) in one of the three blaze paints. At game stops it is enlarged (1rem by 2rem) and sits on the trail line. On the post date line it shrinks to 0.45rem by 0.9rem.
- **Hover / Focus-within (stops only):** the blaze stretches vertically (scaleY 1.35) and brightens (brightness 1.18) over 0.4s with an ease-out-expo curve. This is the one hover motion in the system.

### Game Stop
A cover in a cream notice frame (pixelated rendering for the pixel art), then a white headline title, the yellow genre line, a 1.3rem serif blurb capped at 38ch, and the play link.

### Play Link
A small brown board labelled "Play on itch.io" with a yellow outward arrow. On hover, the label underlines.

### Lists
Workshop entries and post rows sit on the ground, separated by the 1px trail-dash line. Post titles are serif with a blue-tinted underline; on hover the title goes bright white and the underline becomes full Writing Blue. Years are captions in Lichen Muted.

### Reading Sheet
Light paper (4px corners, sheet shadow) carrying the Overpass headline, a date line marked by a small blue blaze, and serif prose in ink. Links use Paper Link Blue. Code uses the github-light highlighting theme, with inline code on an 8% ink tint. Blockquotes are italic, in Muted Ink, with a 1px left rule.

### Navigation
On inner pages a small brown home marker (emblem plus name) sits at top left, with Games and Writing as plain Overpass 700 links at the right. The footer opens with a brown "End of trail" sign carrying a white blaze, followed by the outbound links and the copyright in caption size.

### Motion
The dashed trail line draws down once on load: a clip-path reveal over 1.6s after a 0.2s delay, eased with cubic-bezier(0.16, 1, 0.3, 1). Under reduced motion every animation and transition is disabled.

## Do's and Don'ts

### Do:
- **Do** build every sign-like element as a flat Painted Sign Brown board with Sign Cream lettering in Overpass and the board shadow.
- **Do** mark each section with a painted blaze in its Blaze Code paint (yellow games, white main trail, blue writing).
- **Do** keep hover to underline changes (1px underline thickening to 2px), with the stop-blaze repaint as the only hover motion.
- **Do** put long reading on the Reading Paper sheet, capped at 68ch, in Source Serif 4.
- **Do** frame game covers as cream-backed notices and keep pixel art rendered pixelated.
- **Do** use the yellow 3px focus ring, offset 3px, on every interactive element.

### Don't:
- **Don't** add wood grain, emboss, bevel, carved-letter or texture effects to boards; paint is flat by decision.
- **Don't** add motion beyond the trail draw on load and the stop-blaze repaint, and keep both off under reduced motion.
- **Don't** use a blaze in a paint that contradicts its section's code.
- **Don't** add or remove shadows as a hover or state effect.
- **Don't** set long-form text directly on brown boards; boards carry names, labels and short sign text.
