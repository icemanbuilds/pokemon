# Pokémon Catalogue

A fan-made, browsable index of ten Pokémon titles from the Switch era. Two ways to read it:

- **Catalogue**: searchable, sortable card grid where gold marks the mainline.
- **Story tree**: a timeline of one golden spine with six colour-coded branches that fork off in the year they diverge.

No screenshots are scraped and no files are hosted. Every piece of artwork is drawn in the
browser as a deterministic inline SVG from a per-game scene seed.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- [EasyUI](https://easyui.site) components pulled through the shadcn registry and restyled:
  `spotlight-card`, `expandable-search`, `pill-navigation`, `settle-modal`, `meteors`, `badge`
- Framer Motion for the view, card and node transitions

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build
npm run preview  # serve the build
```

## Structure

```
src/
  App.tsx                 state: view, query, branch filter, sort, selection
  data/games.ts           titles, branch metadata, palettes, stories
  lib/scene.tsx           deterministic SVG artwork generator
  lib/color.ts            alpha helper for branch-coloured glows
  lib/motion-tokens.ts    shared easing and durations
  components/
    Hero.tsx              title block, ambient meteors, archive stats
    Toolbar.tsx           search, view switch, sort, branch chips
    CatalogueView.tsx     grid, empty state
    GameCard.tsx          spotlight card with specs
    StoryTree.tsx         desktop timeline and mobile branch stack
    GameDetail.tsx        settle modal with the full record
    ui/                   EasyUI components, restyled to project tokens
  styles/site.css         page grain, art frames, tree geometry, chips
```

## Reading the tree

The gold line is the mainline run: Let's Go (2018), Sword / Shield (2019), Brilliant Diamond /
Shining Pearl (2021), Scarlet / Violet (2022). Branches leave it at their fork year:

| Branch | Colour | Fork |
| --- | --- | --- |
| Legends | Violet | 2022 |
| Side experiments | Coral | 2019 |
| Field research | Cyan | 2021 |
| Off catalogue | Rose | 2022 |
| Cozy | Green | 2022 |

Selecting any node opens the record. "Show in story tree" jumps back to that node and pulses it
once, which is useful when the tree was filtered or the card was opened from the catalogue.

## Notes

- Filters are shared between both views, so a search narrows the grid and dims non-matching nodes.
- Motion respects `prefers-reduced-motion` for view changes, cards and timeline nodes.
- This is an unofficial fan index. All game names and marks belong to their owners.
