# CLAUDE.md: Umzimba, a free exercise finder

The user's own idea (not a client demo, so no banner). Visitors tap a muscle, say what
equipment they have, and see exercises with moving illustrations. It must stay free.
A phone app is planned later, once the user is happy with the website; wait for their instructions.

## Project facts
- **Name:** Umzimba (isiZulu for "body"), a working name chosen by Claude at the user's request.
- **Site type:** tool. The first screen is the working tool; there is no marketing page.
- **Look:** a painted sports hall floor. Court blue panel with line markings, orange = main muscle,
  yellow = helping muscle, square corners, Barlow Condensed headings with Barlow text.
- **People:** aimed at South Africans. Three brown skin tones, natural hair (afro, puff, braids, fade, beard) and
  fuller builds, varied per exercise in `js/figure.js` (BUILD, cast). The Female/Male switch changes the map and every drawing.
  `js/app.js` reshapes the open-source map outlines (SHAPE). Keep people respectful and varied, never caricatures.
- `trainer-review.html` (not linked from the site) is the form a qualified trainer fills in and sends back.
- **Not reviewed by a trainer yet.** The footer says so; keep that until it is true.

## How it is built
- Plain HTML, CSS and JavaScript. No build step, no libraries, relative paths only.
- `js/exercises.js`: the library. One `add(...)` call per exercise.
- `js/figure.js`: draws and animates the figures from joint angles. Conventions are at the top of the file.
  Always look at start, middle and finish of a new drawing in the browser.
- `js/body-paths.js`: body map outlines, MIT licence (see `assets/LICENSE-body-map.txt`; keep the credit).
- `js/app.js`: map, filters, details, saved list. Choices live in the address (`#muscle=chest&have=dumbbell`)
  and equipment, body and saved exercises in localStorage under `umzimba.`.
- Raise `?v=` on every CSS and JS link in `index.html` when changing files.

## Rules
- Exercise text and drawings are original. Do not copy from MuscleWiki or other sites, and do not use the
  Free Exercise DB photos (their ownership is unclear).
- Every muscle needs at least one body weight exercise. Never show an exercise the chosen equipment cannot do.
- No invented reviews, numbers or qualifications. Accessible: keyboard use, visible focus, reduced motion, AA contrast.
- Check 375, 768 and 1280 px wide. If `innerWidth` is larger than the phone width, something is overflowing.

## Going live
Only when the user asks: remove the `noindex` tag, open up `robots.txt`, add a sitemap and canonical address.
