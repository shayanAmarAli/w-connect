# Wakeel Connect — website

Marketing site for Wakeel Connect, built from the **Wakeel Connect** page of the Figma file
(`Wakeel Connect V2 (Light Mode)` frame, node `2210-827`, 1280 px wide).

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui (Base UI, `base-nova`) · lucide-react.
Chakra UI is intentionally **not** used: it requires Emotion (runtime CSS-in-JS), forces client components and ships a second theme/reset that conflicts with Tailwind.

**Full screen/component/responsive spec:** [`docs/design-spec.md`](docs/design-spec.md).

```bash
npm run dev     # http://localhost:3000
npm run build   # production build, prints static vs dynamic routes
npm run lint
```

## Structure

```
src/
  app/                    routes only (App Router). Server Components by default.
    layout.tsx            <html>, fonts, default metadata
    page.tsx              Home: composes sections from components/home
    globals.css           Tailwind + design tokens (single source of colors/radius)
    <route>/page.tsx      find-a-wakeel, practice-areas, services, bar-verification,
                          for-lawyers, how-it-works, blogs (add as they are built)
  components/
    ui/                   shadcn primitives — add with `npx shadcn add <name>`, edit sparingly
    layout/               site-header, site-footer, announcement bar (shared by all routes)
    home/                 one file per Home section (hero, stats, directorate, …)
    <route>/              sections used only by that route
    shared/               components reused by 2+ routes (lawyer-card, section-heading, …)
  lib/
    utils.ts              cn()
  content/                typed static content (lawyers, services, nav) until a CMS/API exists
public/images/            optimized images; always render through next/image
```

## Conventions

- Server Components by default; add `"use client"` only on the smallest interactive leaf (select, modal, mobile menu).
- Style with Tailwind utilities that use the tokens (`bg-primary`, `text-muted-foreground`). No hard-coded hex in components.
- Images: `next/image` with explicit `sizes`; fonts: `next/font` only.
- Links styled as buttons: `<a className={buttonVariants()}>` (or `next/link`), not a `<button>` wrapping a link.
- Copy stays inline in JSX (no i18n layer yet).

## Design tokens (from Figma)

Light theme only: of the Wakeel Connect frames, only the home page has a dark version (`Wakeel Connect V2 (Dark Mode)`), so there is no dark mode.

Values below were read with the Figma MCP from `Wakeel Connect V2 (Light Mode)` (node `2210:827`), in the copy `xkxp5fHbhwzn96tsdC5MkX`. The design was imported from a Tailwind-built HTML page (html.to.design), so sizes, spacing, radii and most shadows are exactly Tailwind's default scale.

| Token (Tailwind class) | Value | Used for |
|---|---|---|
| `background` | `#F8FAF8` | page |
| `foreground` | `#0F1715` | headings, ink |
| `body` | `#4B5553` | paragraph text |
| `body-strong` | `#374140` | emphasized body text |
| `muted-foreground` | `#647470` | captions, helper text |
| `primary` | `#006837` | brand green, CTAs |
| `accent` | `#E8FFE9` | mint chips, highlights, glow |
| `secondary` / `muted` | `#F1F5F2` | alt section surface |
| `card` | `#FFFFFF` | cards, stats strip |
| `border` | `#DCE4DE` | default 1px border |
| `border-soft` / `border-subtle` | `#E2E8E4` / `#E9EFEA` | dividers |
| `glow` | `#E0EFE6` | hero side glow |

**Type:** Inter for body and UI text; Manrope (`font-heading`) for headings, buttons and labels. Scale = Tailwind `text-xs` to `text-5xl` plus a 68px hero (`leading-[1.1]`). Tracking: `tracking-tight` on large headings, `tracking-wider`/`tracking-widest` on uppercase labels. Figma also lists FreeSans/FreeSerif/Liberation Mono; these are import fallbacks for the ✦ glyph and `font-mono`, not design fonts.

**Radius:** `rounded-full` (pills), `rounded-3xl` 24, `rounded-2xl` 16, `rounded-xl` 12, `rounded-lg` 8, `rounded-md` 6, `rounded-sm` 4.

**Shadows:** `shadow-xs` (0 1 2 #000/5%), Tailwind `shadow-md/lg/xl`, plus `shadow-brand` (green CTA glow), `shadow-card`, `shadow-elevated`, `shadow-elevated-lg`.

**Blur:** Figma's blur radius is twice the CSS value. Layer blur 128 → `blur-3xl` (64px); background blur 24/48 → `backdrop-blur-md`/`backdrop-blur-xl`.

## Per-screen looks (decision: each screen keeps its own Figma look)

| Look | Screens | Scope | Page bg | Ink / body / muted text | Body font |
|---|---|---|---|---|---|
| Home | Home (`2210:827`) | default `:root` | `#F8FAF8` | `#0F1715` / `#4B5553` / `#647470` | Inter |
| Inner | Find a wakeel, Our Service, For Lawyers, Blogs | `data-look="inner"` | `#F2FCF2` | `#151E18` / `#3F4940` / `#515D57` | Manrope |
| Modal | Lawyer info modal (`2282:6528` over `#000` at 50%) | `--color-m-*` tokens | white card | `#0F172A` / `#334155` / `#64748B` | Arial |

The inner pages also use surface tones `#ECF6ED`, `#E6F1E7`, `#E1EBE1`, pills `#A1F1B7`/`#94F7B2` and a second green `#1E7042`. Their roles get read from Figma when each section is built. **Modal size (decided):** the Modal Card frame is drawn 1.254× larger than its original. The file's own variables record width 622, and 780 ÷ 622 = 1.254. Build it at the **original sizes**: 622px wide, 12px card radius, 10px small radius, 12px body text. In general, divide the frame's values by 1.254.

**Page shells (header + footer) differ too:**
- Shell A (floating pill navbar, institutional footer): Home, Find a wakeel, Our Service. It keeps the home colours on every page.
- Shell B (125px header `#F2FCF2` at 90%, 479px footer `#ECF6ED`): For Lawyers, Blogs.

Routing: `app/(shell-a)/` serves Home (header overlaps the hero). `app/(shell-a-inner)/` serves `find-a-wakeel/` and `services/` (same header, not overlapping). `app/(shell-b)/` serves `for-lawyers/` and `blogs/` with a sticky blurred header band and the footer inside a `#ECF6ED` band. Inner pages wrap their content in `<main data-look="inner">`. Icons on the inner screens render by Figma layer id through `FigmaIcon` (`src/content/figma-icons.json`).

Header and footer links already point at planned URLs. These have no Figma design yet and return 404 (the branded page in `app/not-found.tsx`, built from Home's existing styles since Figma has no 404 design) until one exists ("How it works" points at the Our Service section `/services#how-it-works` instead): `/practice-areas` (+ 4 sub-pages), `/bar-verification`, `/login`, `/sanad-audit-criteria`, `/about`, `/privacy`, `/terms`, `/bar-roll-compliance`, `/governance-charter`.

**Content to replace before launch:** the home photos in Figma are low resolution (the hero photo is 351×256 shown at 981×715; card photos are 512px wide). Figma also reuses Syeda Amina Kazmi's photo for Aiman Farooq. The search dropdowns have only the value Figma shows, so the full option lists are needed.

**Dark mode (decided: Home only, exact Figma):** Home follows the dark frame "Wakeel Connect V2 (Dark Mode)" (node `2210:3`, data in `docs/figma-extract/read-5-dark-home*`). It has the same sections and text as the light Home; colours, some weights and sizes, the logo and the footer differ. Mechanism: a script in `app/layout.tsx` sets `data-theme` on `<html>` before first paint (saved choice, else the device setting); the `dark:` variant (`globals.css`) applies only inside Home's `[data-home]` wrapper, so inner pages stay light. Dark tokens live under `[data-theme="dark"] [data-home]`, and per-element differences are `dark:` classes. The sun/moon toggle (`layout/theme-toggle.tsx`, no Figma design) is shown on Home only and saves the choice in the visitor's browser. The dark footer is its own component (`layout/site-footer-dark.tsx`).

**Dropdowns (decided):** the 4 dropdowns use `FormSelect` (Base UI Select, already a dependency) instead of native `<select>`, whose popup macOS/iOS draws and CSS can't style. Figma has no open-menu state, so the popup reuses the input-field tokens. Option lists live in `src/content/form-options.ts`: categories and cities reuse lists from elsewhere in the design; the advocate sort options are derived from card fields and are not in Figma. Replace both when real lists exist.

**Interactive controls (client-side, no backend):** Blogs topic tabs + search and Our Service category tabs + search filter their cards (`filter-list.tsx`; the topic/category → card mapping is ours, Figma only shows the "All" state). Find a wakeel filters are native inputs in one form, so they toggle and "Reset All" restores the defaults; filter chips can be removed. Pagination (`pager.tsx`) switches pages, but only page 1's cards exist. The earnings-calculator chips, court and slider are selectable; the estimate stays Figma's sample. On desktop, the tab rows wrap (Figma's rows overflow their boxes, which hid tabs from mouse users).

**Known limitations (no backend yet):** filters, sort and the directory search don't change the results; pagination shows the same cards; forms (`HeldForm`, brief form) keep input in the browser and send nothing. Every advocate card opens the lawyer modal. Figma fills it only for Barrister Danial Jahangir; the other three use their card data (credential, experience, verification badge, rating, practice areas, fee), and the about/availability/languages sections are left out for them until that content exists. The For Lawyers earnings calculator shows Figma's single result (4 matters → PKR 384,000) until the business formula is supplied. On Our Service, Figma puts the announcement bar inside `main` with a 25px offset; the shared layout renders it on top instead.

**Footer (decided):** shell A pages get **one footer**, the institutional footer (node `2282:6379`). The second "Footer" layer (332px) in the Find a wakeel and Wakee Info Modal frames is hidden in Figma (it exports as 1×1), so it isn't built.

**Fonts** (taken from the font files Figma loaded): **Manrope** is the primary family for headings and body. **Noto Nastaliq Urdu** is used for the Urdu tagline in the footer; add it via `next/font` when the footer is built. **Poppins** only shows up in the alternative "Html → Body" dark concept, not in V2.

**Shape:** pill buttons and chips (`rounded-full`); cards about 16 px radius (`rounded-xl`); content width 1120 px inside a 1280 frame.
