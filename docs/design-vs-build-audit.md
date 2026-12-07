# Design vs build audit: About and Licences

Compared on 3 December 2026.

- About: Figma file `5U0OoBowY9jEki6Cvx6ci6`, frame **About Us** (`3846:2702`) against `about.html`.
- Licences: Figma file `egarqYKdy50DNE4hVitrev`, frame **Licensing and Registration** (`60:430`) against `licences.html`.

"Rec" is a suggested winner. The decision is the design lead's. D = design wins (change the build), B = build wins (update Figma), ? = needs a decision or information.

## About

| # | Item | Figma | Build | Rec |
|---|------|-------|-------|-----|
| A1 | Nav over the hero | White bar on the navy hero, five items including Resources | Transparent over the hero, white logo and links, ghost Sign In and white Book a Review; Resources sits inside Company; About us is linked | B |
| A2 | Mission and Vision order | Mission, then Vision | Vision, then Mission (EN comment) | B |
| A3 | Team structure | "Our Team. The people behind Multigate.", four leads, 16 staff names | "Our Executive Team" and "Our Board of Directors", each with a body line, photo cards and full-width hairlines; no staff list; no overall title | B |
| A4 | Board of Directors | Not designed | Four cards. Aisha Babangida, Dayo Okusami and Nwabueze Amiaka use a grey placeholder. Eghosa is "Founder & CEO" here and "Founder & Group CEO" in the committee | ? |
| A5 | Group body lines | Not in Figma | "The people who lead Multigate day to day, across operations, risk, compliance and legal." and "The directors who guide our strategy and hold the business to account." (written by Claude, unapproved) | ? |
| A6 | Core values section | Static illustrations in five cards | Live swaying 3D wireframes, pinned section that scrolls sideways, clickable dots, objects drift against the cards | B |
| A7 | Perks | Six perks | Same six, same copy | none |
| A8 | Phone layout | Not designed | Built for under 768px | B |
| A9 | Tablet layout (768 to 1199px) | Not designed | Not built (scaled desktop) | ? |

## Licences

| # | Item | Figma | Build | Rec |
|---|------|-------|-------|-----|
| L1 | Hero button | "See open roles" | "Book a Review" | ? |
| L2 | How licences are shown | Grid of cards under "Our Regulatory Licenses & Approvals" | Interactive globe; click a country for a detail panel; heading removed | B |
| L3 | Ethiopia | Card: "Ethiopia : Approved FX & B2B Remittance service provider" | Not in the build and not in the licence table supplied (seven countries) | ? |
| L4 | Licence wording | e.g. "Nigerian International Money Transfer Operator (IMTO)", "Kenya: Approved FX&B2B Remittance Service Provider", "Mozambique: Local Revenue Account Approved", "End of Remittances to Banks, Mobile Wallets and OTC Cash Pick-ups" | Wording from the compliance table, split into Licence or No-objection approval, with Regulator and Held by | ? |
| L5 | Spelling | "License" | "Licence" (British, as the rest of the site) | B |
| L6 | Hero line "seven markets" | Says seven | Says seven (becomes eight if Ethiopia is added) | ? |
| L7 | Certifications | Six cards: NDPR, PCI DSS, ISO 22301, ISO-IEC 20000, ISO-IEC 27001, Swift | Same six, same copy and logos | none |
| L8 | Globe and detail panel | Not designed | Built (desktop, tablet, phone) | B |

## Site-wide

| # | Item | Figma | Build | Rec |
|---|------|-------|-------|-----|
| S1 | Footer Trust links | Licences, Certifications, Swift | Licences links to the page; the other two go nowhere yet | ? |
| S2 | Motion, sound switch, booking dialog | Not shown | Built | B (document in Figma notes) |

## Figma updated to match the build (3 December 2026)

Decision: use what is in the build (every row above resolved as build wins). The original frames were left untouched; the changes were made on copies placed to the right of each original, so nothing is lost and the two can be compared.

| Figma frame | File | Node | What changed |
|---|---|---|---|
| About Us (matches build, Dec 2026) | `5U0OoBowY9jEki6Cvx6ci6` | `4339:78` | Transparent hero nav with ghost Sign In and white Book a Review; Resources folded into Company; Vision above Mission; team rebuilt as Our Executive Team and Our Board of Directors with body lines, placeholder portraits, hairlines; staff list removed; sections below moved up |
| Licensing and Registration (matches build, Dec 2026) | `egarqYKdy50DNE4hVitrev` | `103:123` | Same hero nav; hero button now Book a Review; card grid replaced by the globe section (sphere, land dots, licensed countries, pins, labels, legend, hint); certifications and footer follow |
| Licences / Country panel / Nigeria selected | `egarqYKdy50DNE4hVitrev` | `108:123` | The detail panel as built: index, close, dot silhouette with crosshair and ruler, country, licence rows, previous and next |
| Assets / Flags used by the globe labels | `egarqYKdy50DNE4hVitrev` | `109:123` | Source flags (flag-icons set) used in the labels |

Phone layouts (390 wide, added the same day, drawn from the built phone pages):

| Figma frame | File | Node | Notes |
|---|---|---|---|
| About / Phone 390 (matches build, Dec 2026) | `5U0OoBowY9jEki6Cvx6ci6` | `4348:100` | Whole page: nav, hero, story, Vision and Mission, core values (first card shown), Executive Team, Board, perks, footer |
| Licences / Phone 390 (matches build, Dec 2026) | `egarqYKdy50DNE4hVitrev` | `111:123` | Hero, globe at rest, country chips, certifications, footer |
| Licences / Phone 390, Nigeria selected (matches build, Dec 2026) | `egarqYKdy50DNE4hVitrev` | `111:338` | Globe zoomed on Nigeria, selected chip, detail card |

How these frames are made: shapes, rules and text are editable layers (one text layer per line, with the right font, weight and tracking); they are positioned absolutely, not auto-layout. Photos, illustrations, the globe and the country silhouette are placed as images exported from the build. They are a faithful reference for developers, not a component library.

Not represented in Figma: motion (reveals, pinned sideways scroll, live swaying objects, globe drag and fly-to), the other six country panels (same layout as Nigeria), the open phone menu sheet, the other four core-value cards on the phone carousel, and the tablet layout.
Ethiopia: not added, because the build and the compliance table have no Ethiopia licence.

## About page rebuilt to the updated design (7 December 2026)

Figma node `117:78` (file `egarqYKdy50DNE4hVitrev`) is now the source of truth for About. Built: Our purpose section with the dot world map (replaces the founder note), centred core-values heading with the card row below (fits the viewport, scrolls sideways when pinned), "Our Team. The people behind Multigate." with the executive row, the 16-name staff list, a divider, then the Board of Directors. Phone layout updated to match.
Not reproduced: the faint diagonal hero pattern; hero kept at 800 tall (Figma 737). Values dots removed (not in the design).

## About page: type scale update and interactive map (7 December 2026)

Figma `117:78` re-read after the text sizes were fixed. Build now follows it: hero 737 tall with 44/48 headline; Our purpose heading 32/38 and body 16/22; quote, Vision and Mission 32/38; values heading 32/38 and intro 18/26 (copy: "Our values", "Five core values that guide how we work and serve."); team title and Board heading 32/38; executive names 20/28 with 14/24 roles; staff list 16/24; Board body 18/26. Vertical positions were checked against the Figma text positions (within a few pixels).
Skipped: the Inter paragraph "At the heart of everything we do…" exists in the Figma layer list but does not render in Figma, so it is not in the build.
Interactive map (not in Figma): dots swell and turn blue under the pointer; the seven licensed markets (Nigeria, Canada, Kenya, Mozambique, Uganda, Ghana, Mauritius) are pulsing pins that open a card linking to the licences page. Pin positions are placed by eye on the dot map, so check them.

## News and Insights page (7 December 2026)

Built from Figma `125:3760` (`blog.html`, `assets/pf/blog.js`, `blog-mobile.js`, `blog.css`). The layout, copy, type and images are the Figma design; the Hebbia direction is applied as behaviour and detail, not as a restyle: the featured article is one clickable panel, the filter tabs carry article counts and filter the grid, cards zoom their image and tint the title on hover, and Load More ends in a calm "up to date" state. Phone has a chip-style filter row and a single-column list.
Menu: Resources > Insights and the footer Insights link now open this page on every page.
Open points: no article pages exist, so cards do not navigate; no dates or read times on cards (not in the design); the Technology tab has no articles (shows an empty state); the Figma tab says "Insight" while card labels say "Insights"; the featured title renders in sentence case in Figma although the layer text is Title Case, the build follows the render; card images are 1x exports from Figma.
