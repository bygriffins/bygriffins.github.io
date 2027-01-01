# GRIFFINS — Build Beyond the Obvious

A personal portfolio for Griffins Wamalwa, presented as an independent builder's working archive.

- Live production site: https://bygriffins.github.io
- Repository: https://github.com/bygriffins/bygriffins.github.io
- Current redesign: `redesign/exhibition`
- Stack: semantic HTML, CSS and vanilla JavaScript
- Production hosting: GitHub Pages
- Review hosting: Vercel preview deployments

## Creative direction

An editorial, typographic portfolio with a warm paper / ink palette and restrained orange accents. The work is presented as a collection of real projects at different stages, with CSS-built abstract compositions used as illustrations rather than fabricated product screenshots or stock photography.

## Structure

- `index.html` — portfolio content and semantic page structure
- `css/site.css` — design tokens, responsive layout and visual compositions
- `js/site.js` — accessible responsive navigation
- `assets/griffins-mark.svg` — favicon
- `404.html` — not-found page

## Project content

The homepage currently presents NFLY, ExamMate, GeeGee Co., Arverdor International Safaris and African El Suites. Project descriptions and status labels should remain conservative and be updated only when delivery details are verified.

## Local preview

Run `python -m http.server 8000` from the repository root and visit http://localhost:8000.

## Publishing safety

The redesign is developed on `redesign/exhibition`. The production `main` branch and GitHub Pages site are intentionally unchanged. Vercel is connected separately for review deployments; the production branch remains `main`. Do not merge or publish until the owner has reviewed the rendered page and approved publication.

## Remaining review items

- Confirm project descriptions and statuses.
- Replace selected abstract compositions with genuine project screenshots or photography when supplied.
- Confirm preferred public contact method and verify external destinations.
- Review typography, spacing and contrast on actual mobile and desktop browsers.
- Check keyboard navigation, reduced-motion behaviour and browser console.
- Obtain explicit approval before merging into `main`.
