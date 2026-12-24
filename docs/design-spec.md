# Wakeel Connect — design spec

One place for every screen, component, style and responsive rule. Source: the **Wakeel Connect** page of the Figma copy `xkxp5fHbhwzn96tsdC5MkX` (read with the Figma MCP, 2026-12-24). Colours, sizes and fonts here come from Figma. Anything that is *not* in Figma is marked **Proposed**.

Related files:
- `README.md`: tokens, conventions, per-screen looks, decisions.
- `docs/figma-extract/read-1-layers.md`: full layer-by-layer values (generated) for the sections marked "extracted" below.
- `docs/figma-extract/read-1.json`: the raw data behind it.

## 1. Status at a glance

| Screen | Look | Shell | Spec data | Built |
|---|---|---|---|---|
| Home | Home | A | ✅ complete (earlier reads + read 1) | ✅ 11 of 11 sections, responsive-tested (§10) |
| Lawyer info modal | Modal | — | ✅ extracted (read 1) | ✅ native `<dialog>` at ÷1.254 sizes; opens from every advocate card (Figma content for Danial; others show their card data) |
| Blogs | Inner | B | ✅ extracted (read 1) | ✅ responsive-tested (§10) |
| Find a wakeel | Inner | A | ✅ extracted (`read-2`) | ✅ responsive-tested (§10) |
| Our Service | Inner | A | ✅ extracted (`read-3`) | ✅ responsive-tested (§10) |
| For Lawyers | Inner | B | ✅ extracted (`read-4`) | ✅ responsive-tested (§10); earnings calculator is static (§7) |

**All spec data is now extracted.** Every screen's layers, text, styles, photos and the exact SVG of every icon are saved in `docs/figma-extract/`. Building the rest needs no more Figma reads.

## 2. Design system (summary)

Full token tables are in `README.md` → "Design tokens" and "Per-screen looks". In short:

- **Fonts:** Inter (body/UI), Manrope (headings, buttons, labels). Modal: Arial. Mono labels: `font-mono`.
- **Type scale:** Tailwind `text-xs`…`text-5xl` plus 68px hero, 42px home section headings and 52/38/28px inner headings (inner pages).
- **Radii:** full pills; 24 / 16 / 12 / 8 / 6 / 4px; hero card 48/48/36/36.
- **Shadows:** `shadow-xs/md/lg/xl` (Tailwind defaults), `shadow-brand`, `shadow-card`, `shadow-elevated`, `shadow-elevated-lg`.
- **Blur:** Figma blur value ÷ 2 = CSS blur.
- **Three looks:** Home (`:root`), Inner (`data-look="inner"`), Modal (own scope, Tailwind slate + green).

## 3. Shells (header + footer)

| Shell | Used by | Parts | Status |
|---|---|---|---|
| **A** | Home, Find a wakeel, Our Service | Announcement bar (39px), floating pill navbar (86px, overlaps content by 18px), institutional footer (366.5px) | ✅ built: `src/components/layout/*` |
| **B** | For Lawyers, Blogs | Header 125px, `#F2FCF2` at 90%, absolutely positioned over the page, shadow `0 1 8 #000/4%` + background blur 48. Footer: the **same institutional footer** wrapped in a `#ECF6ED` band with padding 64/0/48/0 | ⬜ header content in read-1 layers (Blogs `2282:8863`); footer reuses the built one |

**The nav links differ by page.** Home lists Find a Wakeel · Practice Areas · Fixed Services · Bar Verification · For Lawyers (no active pill). Find a wakeel and Our Service list Find a Wakeel · Our Service · For Lawyers · How it works · Blogs; the current page's pill is `#006837` with white text, the others transparent with `#151E18`/`#374140` text. The header must take its link list and active page as props. In Our Service, the announcement bar sits inside the page content (25px top padding), not above the header.

## 4. Home (1280 × 6895, node `2210:827`)

| # | Section (node) | Size | What it contains | Status |
|---|---|---|---|---|
| 1 | Hero `2210:896` | 1280×1183.6 | Pill tag, 68px headline with highlighted "Truly Trust", subtext, 2 CTAs, framed lawyer photo with 3 floating trust widgets | ✅ `hero.tsx`, `hero-showcase.tsx` |
| 2 | Stats strip `2210:838` | 1280×191 | 4 stats (1,200+, 15+, 8, 100%) with dividers | ✅ `stats-strip.tsx` |
| 3 | In-House Directorate `2210:974` | 1280×989.5 | Header + guarantee badge, 4 leader cards (grayscale photos), institutional backing bar | ✅ `directorate.tsx` |
| 4 | Jurisdiction search `2210:1131` | 1280×343 | 12-col form (practice 5 / bench 4 / button 3), trending search pills | ✅ `search-console.tsx` |
| 5 | Turning Legal Hurdles `2210:1189` | 1280×796.5 | 12-col split heading (eyebrow, 2-line heading, description) + 2 large image cards (Civil & Property Litigation; Corporate, SECP & Tax) | ✅ `legal-hurdles.tsx` |
| 6 | Fixed-Fee Services `2210:1230` | 1280×689 | 12-col: left = "Our Services" pill, heading, 4 numbered service rows with arrows; right = preview card (photo + "Escrow Protection" tag, "48 Hours" turnaround tile, green "Consult a High Court Advocate" tile) | ✅ `fixed-fee-services.tsx` |
| 7 | Marquee `2210:868` | 1280×82 | 7 uppercase words separated by ✦ | ✅ `marquee-banner.tsx` (static; speed not defined in Figma) |
| 8 | Featured Wakeels `2210:1314` | 1280×654 | Header with "Explore all 1,200+ advocates" link; 3 advocate cards (photo, name, bar badge, practice, bio, fee row, View Profile / Book Session) | ✅ `featured-advocates.tsx` |
| 9 | How Every Wakeel is Verified `2210:1422` | 1280×470 | Centered heading (max 576px) + 3 cards (Bar Council Roll Checks, CNIC & Sanad Verification, Genuine Client Reviews) | ✅ `verification-standard.tsx` |
| 10 | Confidential Brief form `2210:1461` | 1280×738 | `#F8FAF8` panel (r 36, p 48): left pitch with 3 checklist points; right form (category select, city, budget, summary textarea, submit) | ✅ `confidential-brief.tsx` + `brief-form.tsx` (submit held in the browser until a backend exists) |
| 11 | Lawyer onboarding banner `2210:1531` | 1280×271 | Gradient card: "For Practising Advocates" eyebrow, heading, text, "Apply to Join Roster" button | ✅ `onboarding-banner.tsx` |

All home icons now use exact Figma SVG paths (`src/components/icons.tsx`). The one exception is the CNIC card's ID-badge icon, which is the official Material Symbols "badge" glyph: it was missing from the Figma export, and its family was confirmed against Figma's own rate_review export.

## 5. Lawyer info modal (node `2282:6528`)

- **Content:** a 263px photo banner (dark overlay gradient, close button, name and credentials overlay), then a body with a verification and rating row (green tint), practice-area badges, bio and track record, an availability/languages meta grid (slate tint) and a footer with price, escrow note and "Book Consultation →".
- **Overlay:** opens over Find a wakeel with a `#000` 50% backdrop (`2282:6527`).
- **Decision:** build at the **original sizes**: divide every Figma value by 1.254 (frame 780px → 622px wide).
- Photos `95ccee2b`, `4da96a74` are in `docs/figma-extract/assets/modal/`.

## 6. Blogs (1280 × 3564, node `2282:8285`, shell B, Inner look)

- **Sections, top to bottom:**
  - Hero: "Legal Insights & Precedents" with an Urdu subtitle, intro and 3 stats (850+ cited precedents, 120+ advocate authors, 100% bar-verified).
  - Editor's pick feature: the SECP Regulations 2026 article, with key highlights, author row and "Read Full Analysis".
  - "Trending in IHC & SHC" side list.
  - "Legal Publications" grid: 6 article cards with category, tag, read time, date, title, excerpt and author, plus sorting.
- **Urdu text** appears in headings: add an Urdu-capable font, or rely on the system fallback, when building.
- **Photos and icons:** all photos are in `docs/figma-extract/assets/blogs/`, and every icon's SVG is in `icons-by-layer.json`.

## 7. Find a wakeel · Our Service · For Lawyers (extracted)

Full values: `docs/figma-extract/read-2-find-a-wakeel-layers.md`, `read-3-our-service-layers.md`, `read-4-for-lawyers-layers.md`. Photos: `assets/<screen>/`. Icons: `icons-by-layer.json`.

**Find a wakeel** (1280 × 3102, shell A, Inner look)

| # | Section | Contents |
|---|---|---|
| 1 | Hero | Ambient glows; breadcrumbs + "Verified Bar Directory • Pakistan" live pill; 38/46 heading; intro; search console (practice-area field with removable chip, city/bench field, "Search Bar" button); trending pills |
| 2 | Directory body | 12-col grid. **Left (5 cols):** filter panel (Bar Sanad Only toggle, practice-area list with counts, court-level checkboxes, consultation-format toggle, fee-range radios, language chips) and the WakeelSafe escrow card. **Right (7 cols):** results header ("42 Advocates Found…", sort select, removable filter badges), In-House Directorate banner, 2 × 2 advocate cards (photo, verified badge, live status, credential chips, rating, fee, specialty tags, "Explore Details"), pagination |
| 3 | Intake banner | "Can't Find the Exact Specialist…", 3 trust points, "Post a Legal Brief" |
| 4 | Trust architecture | Centered heading + 4 feature cards |

**Our Service** (1280 × 5341, shell A, Inner look)

| # | Section | Contents |
|---|---|---|
| 1 | Hero | Eyebrow pill; 52/60 heading "Our services done for you, start to finish"; subtext; 4 trust-metric cards |
| 2 | Filter bar | 6 category tabs (active = green) + search input |
| 3 | Services grid | 3 columns: 9 service cards (photo with tags, title + Urdu label, description, "Included deliverables" box, fee + "Order Service") and 1 full-width EOBI card |
| 4 | How it works | 3 numbered steps |
| 5 | In-house team banner | Text + 2 CTAs, photo with panel badge |
| 6 | Escrow strip | SBP-regulated escrow note + 3 compliance badges |

**For Lawyers** (1280 × 5075, shell B, Inner look; primary buttons use `#16834A`)

| # | Section | Contents |
|---|---|---|
| 1 | Hero | 52/60 heading with a green middle line, Urdu subtitle, 2 CTAs, trust badges, photo bento with two floating badges |
| 2 | Stat pills | 4 stats (PKR 140M+, 1,200+, Zero, 100%) |
| 3 | Credentials | Split: text + 2 feature cards; image card "Direct Bar Integration" |
| 4 | Why advocates choose us | 4 feature cards |
| 5 | Earnings calculator | Practice-focus buttons, court-level toggle, matters slider, output card (PKR 384,000, range 326,400–460,800) |
| 6 | 4-step onboarding | 4 step cards |
| 7 | Testimonials | 3 cards with 5 stars and initials avatars |
| 8 | Final CTA | Heading, helpline and email, 2 buttons |

⚠️ **The earnings calculator needs a business rule.** Figma shows one result (4 matters → PKR 384,000; range = −15% / +20%), but not how practice area, court level and matter count combine. The formula must come from the product owner before the calculator can be interactive.

## 8. Figma read log

| Account | Reads | Result |
|---|---|---|
| shayan@haventures.org (Starter, View seat: 20/month) | about 20, used up 2026-12-24 | Tokens, home page, modal and Blogs (`read-1`), photos for home |
| shayanamaralie@gmail.com (Starter, Full seat; cap not published) | 11 on 2026-12-24: 1 test, 3 screen extractions, 5 asset downloads, 2 icon exports | Find a wakeel, Our Service, For Lawyers (no sections cut off); all photos; all 194 icon SVGs |

Nothing is still needed from Figma to build all 6 screens.

## 9. Responsiveness (implemented; layout rules are Proposed, not from Figma)

Figma only has 1280px desktop frames. At **≥1280px (`xl`) the page renders the Figma values exactly**. Below that, layouts only reflow, reusing sizes that exist in the design.

**Breakpoints:** base < 640 · `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 (= Figma). Content keeps Figma's max widths (1240 / 1176) and is centred on wider screens.

| Pattern | base (phone) | md (tablet) | lg (1024) | xl ≥ 1280 (Figma) |
|---|---|---|---|---|
| Side gutter to content | 20px | 52px | 52px | 52px (Figma) |
| Navbar | logo + Post a Brief + **menu** (Log in moves into menu) | + Log in | same | full pill nav, no menu |
| Directorate cards | 1 col (2 from `sm`) | 2 | 2 | 4 |
| Featured advocate cards | 1 | 1 | 1 | 3 |
| Verification cards | 1 | 3 | 3 | 3 |
| Stats | 2 | 2 | 4 | 4 |
| Hurdles / Services split | stacked | stacked | 2 columns | 2 columns |
| Brief form section | stacked | stacked | stacked | 2 columns |
| Search form | stacked | stacked | 5/4/3 columns | 5/4/3 columns |
| Hero headline | 36px | 48px | 68px | 68px |
| Section headings 48 / 42 / 36px | 28px | 36px | 48 / 42 / 36 | Figma |
| Section vertical padding 80–96px | 48px | 64px | 80–96 | Figma |

Small-screen fixes made during testing:
- **Hero photo card:** the experience badge drops below the trust tag.
- **Guarantee bar:** stacks text above the button.
- **Brief submit button:** gets side padding.
- **Footer:** the row-height pin and copyright offset apply only at desktop.

**Mobile menu: Proposed.** There's no Figma design for it. It uses existing navbar styles and the native `<details>` element (no JavaScript), plus the official Material Symbols menu/close icons.

**Foldables / dual screens: not implemented.** The planned approach was `horizontal-viewport-segments: 2` (Chrome/Edge 138+): one column per screen panel, with content kept off the hinge. The test browser could not emulate a hinge: Chrome DevTools Protocol accepted a display-feature override, but `viewport.segments` stayed at 1, so segment-specific CSS would ship untested. Device-posture emulation did work, but posture isn't used.
- **Today on a foldable:** the page uses the normal width-based layout. Each panel of a book-style fold behaves like a tablet or phone width.
- **To add it:** test manually in Chrome DevTools (device toolbar → a dual-screen device → span) or on a real device, then add the segment rules to the three split layouts.

**Phones:** no full-height (`100vh`) areas exist, so no `dvh` was needed. Safe-area insets: the layout has no fixed or edge-to-edge elements that could sit under a notch.

## 10. Responsive test record (2026-12-24)

Production build (`next build && next start`), Chromium with the cache disabled, widths **320, 375, 390, 412** (small, mobile emulation) · **768, 820, 1024** (medium) · **1280, 1440, 1920** (large).

- **Sideways scroll:** none at any width (page width = viewport).
- **Elements past the screen edge:** 0 at every width (the marquee's intentional clipping is excluded).
- **≥1280:** every section height matches Figma (1184 / 191 / 989 / 343 / 795 / 689 / 82 / 654 / 470 / 738 / 271). Remaining 0.5–1px differences are Figma rounding text-line heights.
- **Visual review** at 375, 768 and 1024 found 9 issues: 2 overlaps, 2 cramped footer layouts, uneven tablet gutters, lone grid cards, a cramped navbar, cramped 4/3-card grids and truncated fields at 1024. All are fixed and re-verified.
- **Inner screens and modal (same date, same method):** Find a wakeel, Our Service, Blogs and For Lawyers have no sideways scroll and 0 elements past the edge at all 10 widths. At 1280, Blogs is 3503px (Figma 3564) and For Lawyers 5071px; the remaining differences are the sticky shell B header (in flow instead of overlapping) and text wrapping. Visual review fixed missing `text-lg` line heights (16 places), the Blogs feature image side (left, per the Figma render) and Figma's explicit line breaks. The modal is 622px wide from 768 up and a 343px scrolling sheet at 375.
- **Safari 26.6.2 (2026-12-25, macOS, via `safaridriver`):** all 5 pages at 336 (Safari's minimum window width), 375, 390, 412, 768, 820, 1024, 1280, 1440 and 1920. There's no sideways scroll, the dropdowns open below their field, pick by mouse and submit their values, and the modal fits at 390 and 1280. Fixed during this pass: the Blogs sidebar widened the grid in Safari (`min-w-0`), and the Blogs stats card overflowed at ≤336 in both browsers. That one was hidden by the hero's `overflow-hidden`, so the audit now also flags clipped elements (it skips only `aria-hidden` decoration and sideways-scrolling strips).
- **Interaction pass (2026-12-25, Chrome + Safari):** every tab, filter, checkbox, radio, chip, pagination button, calculator control, modal trigger and menu was clicked; a hit test confirmed nothing covers them at 1280 and 390. Fixed during this pass: dead tabs, search, pagination, filters and calculator controls (now working); the Blogs stats card overlapped the intro at 1024 (side by side only from xl now); desktop tab rows hid tabs; the phone menu stayed open after navigating and ignored taps outside it and Escape; re-tapping "How it works" didn't scroll; filter-chip × and slider tap targets were too small; the two search boxes had no label. Safari's WebDriver stopped delivering native clicks partway, so its click checks used a hit test plus a DOM click.
- **Desktop exactness, all screens (2026-12-25, 1280px):** every section's height was compared with the Figma frames in `docs/figma-extract/`. Find a wakeel, For Lawyers, Home and the rest of Our Service and Blogs are within 0.5px. The two exceptions are intentional: the Blogs topic bar (+32px) and the Our Service category bar (+36px), whose tabs wrap on desktop. The modal is 622 × 735.3 (Figma ÷1.254 = 622 × 733.0); the 2px is Figma's own frame, whose children add up to more than it. Fixes: Figma grid frames shorter or taller than their content (directory pb-5, Blogs 483px card rows, For Lawyers 538px card, 292px steps, 343.9px service steps), wraps Figma shows (escrow point line break, squeezed SECP tag), Figma's per-title line heights (Divorce 27.5px), and the modal's line heights plus Figma's inner strokes (padding = Figma ÷1.254 − 1).
- **Dark Home (2026-12-25, 1280px, Chrome + Safari):** sections match Figma `2210:3` within 1px (hero 1183.6, stats 191, directorate 936.5, search 343, hurdles 795.5, services 688, marquee 86, featured 654, verification 470, brief 738, onboarding 271), header 79, footer 382.5, page 6845 vs 6844.6. No sideways scroll or edge overflow at 320–1920 (Safari 336–1920). Toggle, saved choice, device-setting fallback and live device changes verified; inner pages stay light with dark saved.
- **Not tested:** real devices (including iPhone Safari), Firefox, foldable hinge (emulation unavailable), keyboard-only navigation beyond the menu toggle.

## 11. Content to replace before launch

- Low-resolution photos in Figma (hero 351×256 shown at 981×715; cards 512px wide).
- Aiman Farooq reuses Syeda Amina Kazmi's photo.
- Dropdown option lists (`src/content/form-options.ts`) are stand-ins reused from elsewhere in the design; advocate sort options are not in Figma.
- Pages linked from the nav/footer with no design yet: see `README.md`.
