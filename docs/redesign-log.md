# Roxem design refinement — handover log

Shared log for the seven-step design refinement. Every step reads this file first and appends
its own section at the end. The assignment is a **refinement, not a redesign**: keep the colour
scheme, the logo, the instrument-panel language and every visualisation, and invent no facts.

---

## Step 1 — Audit and baseline (2026-12-05)

### 1.1 Project confirmation

| Check | Result |
|---|---|
| Repository | `hlindholmer-creator/roxem-website`, branch `main` (matches `CLAUDE.md`) |
| `package.json` | `name: "roxem-web"`, description "Roxem – webbplats för aktiv förvaltning av batterilager" |
| Domain / content | `siteUrl` = `https://www.roxem.se`; Swedish content about Roxem, Mariestad; logo "ROXEM" + pulse mark |
| Vercel | project `hlindholmer-5940s-projects/roxem-website`, production deployment `dpl_5kD9YXohaPAn4sMtzmpeBVhk8Hbq` = commit `0cc1389`, alias `roxem-website.vercel.app` |
| Other projects | Nothing points to any other project. **Confirmed: this is the Roxem website.** |

**Uncommitted changes at the start of step 1 (left untouched):**

```
 M README.md                    (font list in the stack line)
 M src/app/globals.css          (type scale retuned for Poppins: display 80→72 px max, h1 64→56,
                                 h2 48→44, h3 21→20; adds hyphens:auto + overflow-wrap:break-word)
 M src/app/opengraph-image.tsx  (OG image loads Poppins woff files)
```

Ignored, untracked files also in the folder: `Infrastructure Investment Strategy.pptx` (the
colour-scheme source) and `.pptx-extract/`. Both are in `.gitignore`.

> **Important for later steps:** the deployed site (and therefore every rendered measurement
> below) is commit `0cc1389`, **without** the uncommitted `globals.css` type changes. The external
> critique also matches `0cc1389` (80 px H1, 21 px lead). The owner of those uncommitted changes
> must decide whether to commit them before step 2. Step 2 rewrites the type scale anyway.

### 1.2 Codebase map

**Stack.** Next.js 16.4 (App Router), React 19.3, TypeScript strict, Tailwind CSS 4.3 via
`@tailwindcss/postcss`. No UI, chart or animation libraries. Runtime dependencies are only
`next`, `react`, `react-dom`, `geist`, `@fontsource-variable/inter` and `@fontsource/poppins`.

**Styling.** Tailwind utilities in JSX plus one global stylesheet, `src/app/globals.css`, which holds:
- `@theme { … }` design tokens (colours, fonts, containers, easing)
- `@layer base` (body type, heading font, focus ring, reduced motion)
- `@layer components`: type classes (`.type-display/-h1/-h2/-h3/-lead/-label/-small`),
  `.container-site`, `.section-y`, `.section-y-sm`, `.grid-lines-dark`, `.field`,
  `.field-dark`, `.range`, `.faq-item`, `.prose-roxem`
- keyframes and motion classes (`.trace-track`, `.flow-line`, `.live-dot`, `.reveal`, `.draw-x`)

There are no CSS modules and no `tailwind.config`.

**Homepage section order** (`src/app/page.tsx`):

| # | Eyebrow | Heading | Component | Background |
|---|---|---|---|---|
| — | Aktiv förvaltning av energilager | Frigör intäktspotentialen i ditt batterilager. | `components/home/Hero.tsx` (+ `FrequencyVisualization.tsx`) | midnight `#12251D` + grid |
| 01 | Energilagret som investering | Ditt batteri kan göra mer än att lagra energi. | `components/home/OpportunitySection.tsx` (+ `diagrams/FrequencyBand.tsx`, `diagrams/EnergyFlowDiagram.tsx`) | paper `#F4F1EA` |
| 02 | Från energilager till intäktsmöjlighet | Fyra steg. Vi hanterar komplexiteten. | `components/home/ProcessSteps.tsx` (content `content/process.ts`) | card `#FBFAF6` |
| 03 | Beräkna potentialen | Vad kan ditt batterilager generera? | `components/calculator/CalculatorSection.tsx` → `RevenueCalculator.tsx`, `fields.tsx`, `CalculatorResults.tsx` | navy `#1B3328` |
| 04 | Ett enklare sätt att äga energilager | Du äger batteriet. Vi hanterar komplexiteten. | `components/home/ValueProposition.tsx` | paper |
| 05 | Intelligent energiförvaltning | Anpassad för en elmarknad i ständig förändring. | `components/home/MarketOverview.tsx` (+ `diagrams/MarketTimescale.tsx`, `content/markets.ts`) | midnight |
| 06 | Erfarenhet och arbetssätt | Byggt på erfarenhet. Utformat för framtidens energisystem. | `components/home/CredibilitySection.tsx` (`content/credibility.ts`, `content/team.ts`) | card |
| 07 | Teamet | Erfarenhet bakom varje beslut. | `components/home/TeamSection.tsx` → `team/TeamProfiles.tsx` | paper |
| 08 | Frågor och svar | Vanliga frågor om batterilager och intäkter. | `components/home/FAQSection.tsx` → `faq/FAQAccordion.tsx` (`content/faq.ts`) | card |
| — | (pulse mark) | Låt oss hitta potentialen i ditt energilager. | `components/home/BookingCTA.tsx` | midnight + grid (masked to the bottom) |
| — | Footer | | `components/layout/Footer.tsx` | midnight |

Global chrome: `components/layout/Header.tsx` (sticky, midnight, 64 px), `NavLinks.tsx`,
`MobileNavigation.tsx` (below 1024 px), `Footer.tsx`. The section heading block is
`components/ui/SectionHeading.tsx` (`Eyebrow` + `SectionHeading`).

**Fonts** (`src/app/layout.tsx`, all self-hosted through `next/font/local` and `geist`):

| Role | Family | Source | Weights loaded | CSS variable |
|---|---|---|---|---|
| Body | Inter (variable) | `@fontsource-variable/inter` latin woff2 | 100–900 | `--font-inter` → `--font-sans` |
| Headings | Poppins | `@fontsource/poppins` latin woff2 | 500, 600 | `--font-poppins` → `--font-heading` |
| Labels / numbers | Geist Mono | `geist/font/mono` | variable | `--font-geist-mono` → `--font-mono` |

`h1–h4` default to Poppins (base layer). Display numerals that are not headings (the "50", the
"30+ år", the calculator figures) render in **Inter 600**, not Poppins. The OG image
(`src/app/opengraph-image.tsx`) also uses Poppins in the uncommitted version.

**Colour tokens** (`@theme` in `globals.css`, complete list):

| Token | Value | Role |
|---|---|---|
| `midnight` | `#12251D` | darkest green: hero, market section, CTA, footer, header, `html` background |
| `navy` | `#1B3328` | secondary dark green: calculator section, hero panel (80 %) |
| `navy-2` | `#223D31` | dark surface variant (FrequencyBand dark tone) |
| `line-dark` | `#2E4C3D` | rules on dark |
| `line-dark-2` | `#4A5A52` | stronger rules and secondary button border on dark |
| `orange` | `#FF861B` | accent, primary button, accent on dark |
| `orange-hover` | `#FF9A40` | primary button hover |
| `orange-ink` | `#9C4708` | accessible orange text on light |
| `orange-wash` | `#F6E4D2` | Pending note background (dev only) |
| `paper` | `#F4F1EA` | cream section background, body background |
| `white` | `#FFFFFF` | form field fill |
| `card` | `#FBFAF6` | off-white section background |
| `sage` | `#C9D6CE` | defined, not used on the homepage |
| `sage-wash` | `#E4ECE7` | defined, not used on the homepage |
| `ink` | `#12251D` | primary text on light (same value as midnight) |
| `ink-2` | `#4A5A52` | secondary text on light |
| `line` | `#DED9CD` | rules on light |
| `line-strong` | `#CCC6B8` | stronger rules, secondary-light button border |
| `field` | `#76857C` | input border on light |
| `mist` | `#9DB59A` | secondary text on dark |
| `mist-2` | `#8DA592` | tertiary text and field border on dark |
| `snow` | `#F4F1EA` | text on dark (same value as paper) |
| `success` / `success-dark` | `#1D7A4B` / `#4CC38A` | status |
| `danger` / `danger-dark` | `#B42318` / `#FF8A80` | errors |

Hard-coded hex values also appear in SVG diagrams (`EnergyFlowDiagram`, `FrequencyVisualization`,
`opengraph-image`). All of them match tokens.

**Spacing and section padding.** Tailwind's default spacing scale. Section rhythm comes from two classes:
- `.section-y`: `padding-block: clamp(4.5rem, 3rem + 6vw, 8.5rem)`, i.e. 72 px at ≤400 px, 94 px at 768, 109 px at 1024, 134.4 px at 1440. **Used by every homepage section except the hero**, and by `om-oss`.
- `.section-y-sm`: defined but **unused**.
- Container: `.container-site` = max-width 82 rem (1312 px), inline padding `clamp(1.25rem, 4vw, 3rem)`.
- Hero: `pt-14 pb-20 sm:pt-20 lg:pt-24 lg:pb-28` (56/80 px on mobile, 96/112 px on desktop).

**Buttons** (`components/ui/Button.tsx`: `ButtonLink`, `buttonClasses`, `Arrow`):
- Variants defined: `primary`, `secondary-dark`, `secondary-light`, `text-dark`, `text-light`.
- Sizes: `sm` h-10 (40 px, 15 px), `md` h-12 (48 px, 16 px), `lg` h-14 (56 px, 17 px). Radius 4 px.
- **Variants in use on the homepage:**

| Where | Variant / size | Height | Border |
|---|---|---|---|
| Header "Boka ett samtal" | primary / sm | 40 | none |
| Hero "Räkna på ditt batterilager" | primary / lg + arrow | 56 | none |
| Hero "Så fungerar det" | secondary-dark / lg | 56 | 1 px `#4A5A52` (2.2:1 against midnight) |
| Calculator "Få en individuell bedömning" | primary / lg (`buttonClasses`) | 56 | none |
| Market "Läs mer om elmarknaden" | secondary-dark / md + arrow | 48 | 1 px `#4A5A52` |
| Team "Lär känna Roxem" | secondary-light / md + arrow | 48 | 1 px `#CCC6B8` (1.5:1 against paper) |
| CTA "Boka ett samtal" / "Kontakta oss" | primary / lg, secondary-dark / lg | 56 | none / 1 px `#4A5A52` |

  `text-dark` and `text-light` are unused on the homepage. Non-`ButtonLink` controls include the
  header "Logga in" link (40 px), the mobile menu button (44 px), the mobile menu CTA (hand-written
  56 px orange link that duplicates `primary/lg`), the calculator unit toggles, the pause button
  and the FAQ `<summary>`.

**Icons.** Custom SVG line icons in `components/ui/icons.tsx` (24×24 viewBox, 1.5 px stroke,
`currentColor`), with no icon library. Rendered sizes on the homepage: 16 px (arrows, lock,
calculator status, pause), 20 px (CTA contact icons), 24 px in 48 px boxes (process steps),
about 26 px inside the desktop EnergyFlow SVG, 20 px in 40 px boxes (mobile EnergyFlow), 14 px in
28 px boxes (FAQ plus), and 32×16 px for `PulseMark`. The brand pulse is in
`components/brand/Logo.tsx` (`Logo`, `PulseMark`). The logo is **recreated in code from a PNG**;
the official SVG is still outstanding (`docs/CONTENT-DEPENDENCIES.md` #4).

**Breakpoints.** Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. One custom
breakpoint, `min-[420px]`, for the calculator figures. `lg` is the main switch: 116 uses,
against 58 `sm`, 22 `md` and 3 `xl`. The mobile navigation, the 12-column layouts and the
desktop-versus-mobile energy flow diagram all switch at `lg` (1024 px).

**Image assets.** The repo has **no raster images at all**: there is no `public/` folder, and the
only image file is `src/app/icon.svg` (favicon). **No team portraits and no installation photos
exist.** `TeamProfiles.tsx` can show a portrait through `next/image` when `team[].portrait` is
set. The intended folder is `public/team/`, which does not exist yet. A note in
`content/team.ts` says at least one existing portrait belongs to Mariestadstidningen, so the
rights need checking.

**Visualisations:**

| Visual | File | Technique |
|---|---|---|
| Hero frequency animation | `components/home/FrequencyVisualization.tsx` (client) | Inline SVG, `preserveAspectRatio="none"`. Synthetic periodic curve (sum of sines) built at module load; scrolling via CSS `@keyframes trace-scroll` on `.trace-track`; pause via `data-paused` → `animation-play-state`; the pause button is hidden under `prefers-reduced-motion`. Axis labels are HTML. |
| 50 Hz display | inline in `OpportunitySection.tsx` | HTML text, `clamp(5rem, 4rem+5vw, 8.5rem)` |
| Frequency band diagram | `components/diagrams/FrequencyBand.tsx` | HTML/CSS: absolutely positioned spans on a linear 49.4–50.6 Hz scale. `tone="light" \| "dark"`. **Also used on `/marknaden`.** |
| Energy flow diagram | `components/diagrams/EnergyFlowDiagram.tsx` | Desktop (≥1024 px): one inline SVG (viewBox 1198×254) with hard-coded geometry (`NODE_W` 250, `GAP` 66, `NODE_H` 172) and SVG `<text>` at 11–21 user units. Below 1024 px: an HTML `<ol>` vertical sequence. Animated `.flow-line` dashes. |
| Time-scale diagram | `components/diagrams/MarketTimescale.tsx` | HTML/CSS bars on a log time axis. **Also used on `/marknaden`.** |
| Calculator | `components/calculator/*`, logic in `src/lib/calculator/engine.ts`, `assumptions.ts`, `types.ts`, `lead.ts`, documented in `docs/CALCULATOR.md` | React client state; `assessBattery()` / `estimateRevenue()` in pure functions; `useAnimatedNumber` (rAF tween) for figures; log-scale sliders (`toLogPosition` / `fromLogPosition` in `lib/format.ts`). The revenue (kronor) mode only appears when a dataset is active; it is currently off, which gives "Teknisk förhandsbedömning". |
| Also on other pages | `diagrams/CapacityAllocation.tsx` (`/tjansten`), `diagrams/PowerEnergyDiagram.tsx` (`/marknaden`) | HTML/SVG |

No chart library is used anywhere.

**Analytics.** No analytics package or script exists. The footer states "Inga spårningscookies".
Nothing to preserve beyond that promise.

**Shared components (later global changes must not break these pages):**

| Shared item | Used outside the homepage on |
|---|---|
| `globals.css` type classes, `.section-y`, `.container-site`, tokens | every page |
| `SectionHeading` / `Eyebrow` | `/om-oss`, `PageIntro` (all inner pages' intros) |
| `ButtonLink` | `/tjansten`, `/marknaden`, `/kontakt`, `not-found`, Header |
| `BookingCTA` | `/tjansten`, `/marknaden`, `/om-oss` (+ home) |
| `TeamProfiles` | `/om-oss` (default `headingLevel="h3"`) |
| `FrequencyBand`, `MarketTimescale` | `/marknaden` |
| `content/team.ts` | `/kontakt` |
| `Pending` | `/integritetspolicy`, `/kontakt`, `/om-oss`, `/tjansten`; **renders a visible orange "BEKRÄFTAS AV ROXEM" box in `next dev`, nothing in production**. Measure in production builds. |
| `.type-h2` / `.type-h3` | `ArticleSection` (`/tjansten`, `/marknaden`), `ContactForm` |

### 1.3 Rendered baseline

**Method and limits.** The sandbox blocks binding local ports (`listen EPERM`) and also stops
headless Chrome from starting, and it does not allow writing `.claude/launch.json`. A local
production build (`next build --webpack`) **compiled successfully**, but it could not be served.
All rendered values below were therefore **measured in the in-app browser against the production
deployment `https://roxem-website.vercel.app/` (commit `0cc1389`)**, using viewport emulation and
`getComputedStyle` / `getBoundingClientRect`. They describe `0cc1389`, not the uncommitted type
changes. Values marked *(code)* come from the source code only.

**Screenshots.** Full-page screenshots **could not be saved** to `docs/baseline/`, because the
browser tool returns images to the agent only and headless Chrome cannot start in the sandbox.
`docs/baseline/capture.sh` is included so the owner can produce them outside the sandbox (one
command, uses the installed Google Chrome).

| Metric | Value |
|---|---|
| Homepage height at 1440 px | **10 758 px** (≈ 12 screens of 900 px) |
| Homepage height at 1024 px | 10 688 px |
| Homepage height at 768 px | 14 116 px |
| Homepage height at 390 px | **17 270 px** (≈ 20 screens of 844 px) |
| Homepage height at 375 px | 17 752 px |
| Calculator section top offset at 390 px | **4 560 px** (form starts at 4 991 px), about 5.4 screens down. At 375 px: 4 647 px. |
| Distinct font-size/weight combinations (visible HTML text, 1440 px) | **29** (36 when the family is included as well) |
| Smallest visible text | **7.8 px**: the subscript "0" in "f₀ = 50,00 Hz" (hero panel). Then **10 px** Geist Mono "Urladd." / "Laddn." (hero panel axis). Then 11 px mono across the hero axis (50,1 / 50,0 / 49,9), the FrequencyBand bands and ticks, the calculator range limits and badges, and the 11-unit SVG labels in EnergyFlow (≈ 11.2 px rendered). |
| Sections with "eyebrow + heading left + paragraph right" | **3 strictly** (02 ProcessSteps, 03 Calculator, 05 Market). All **8** have the same numbered eyebrow + left heading opener; 01, 07 and 08 put other content (50 Hz aside, button, FAQ) on the right. |
| Vertical padding per section | All `.section-y` sections are identical: **134.4 px** top and bottom at 1440, 109.4 at 1024, 94.1 at 768, **72 px** at 390/375. Hero: 96/112 px (desktop), 56/80 px (mobile) *(code)*. |
| Horizontal overflow, document level | **None** at 1440 / 1024 / 768 / 390 / 375 (`scrollWidth − innerWidth = 0`). |
| Horizontal overflow, content clipping | **At 320 px the hero content is clipped.** The 40 px word "intäktspotentialen" forces the hero grid column to its min-content width (≈ 351 px). The section's `overflow-hidden` hides the overflow instead of scrolling, so the eyebrow, H1, lead and buttons are cut off at the right edge (visually confirmed). At 390 and 375 px, "intäktspotentialen" ends at x = 371, exactly at the container's content edge. |
| kW/MW and kWh/MWh toggles | **32 px** high × 44 px wide |
| FAQ expand control | Icon box **28 px** (14 px glyph). The whole `<summary>` is the hit area, though: 72 px high at 1440 and 96 px at 390. |
| Animation pause button | **36 px** high × 75 px |
| Slider | `<input type=range>` hit box 44 px high; visible thumb 20 px (WebKit) or 16 px (Firefox) *(code)* |
| Other small controls | Header "Logga in" and the `sm` button: 40 px. Mobile menu button: 44 px. |

**Section heights at 1440 px:** hero 898 · 01 1 215 · 02 784 · 03 calculator 1 541 · 04 1 131 ·
05 1 299 · 06 1 061 · 07 653 · 08 927 · CTA 672 · footer 512.

**Key positions at 1440 px:**
- H1 (Poppins 600, 80 px): the box is 588 px wide (`max-w-[14ch]`), but "intäktspotentialen" ends at x = 814, **114 px past its own box and 31 px from the panel** (panel starts at x = 845). At 1024 px (H1 64.7 px) the word ends at x = 609 and the panel starts at 614, a **5 px gap**.
- Hero panel: 483 × 511 px, top at y = 250. The text column starts at y = 161 (eyebrow) / 202 (H1) and ends at 851.
- "50" display: 136 px Inter 600. The H1 is 80 px.
- Calculator figures: 30 px (28 px below 640 px).
- Energy flow: rendered SVG scale 1.015; card gap 67 px; labels "kapacitet" 60 px, "bud" 20 px, "ersättning" 67 px wide.
- FrequencyBand ticks, 11 px: 49,9 [1101–1127] · 50,0 [1131–1158] · 50,1 [1162–1188], which leaves **4 px gaps**. At 390 px the three labels **overlap by about 3 px**.

**Contrast (measured on all 349 visible text nodes at 1440 px, alpha and opacity composited).**
All body, heading, label, button and diagram text is **≥ 4.5:1**. The only text below 4.5:1 is
the **section index numerals "01"–"08"** in the eyebrows. They are 12 px, `opacity-80`, and
measure 3.83:1 (orange-ink on paper), 4.04:1 (on card) and 4.07:1 (03, on navy). They are
`aria-hidden`, but they are visible. 05 on midnight measures 4.68:1.

### 1.4 Verification of the external critique

| # | Claim | Verdict | Evidence |
|---|---|---|---|
| 1 | ~8 consecutive sections share numbered eyebrow + heading left + paragraph right | **Partly correct** | All 8 sections open with the same numbered eyebrow and left-aligned H2 (`SectionHeading.tsx`). Only 02, 03 and 05 have a right-hand intro paragraph. 04 stacks the lead under the heading; 06 has none; 01, 07 and 08 have other content on the right. The repetition is real; the exact composition is overstated. |
| 2 | Every section uses ~134 px vertical padding regardless of importance | **Confirmed** | `.section-y` (`globals.css`) = 134.4 px at 1440 px on all 9 non-hero sections, including the 653 px Team section and the CTA. |
| 3 | "Så hänger det ihop" and "Fyra steg" are near-identical and back to back | **Confirmed** (with nuance) | The flow diagram closes section 01 (`OpportunitySection.tsx`) and the steps open section 02 (`ProcessSteps.tsx`). Both are 4-up horizontal sequences with 01–04 numbering, line icons and connecting lines. The rendering differs (SVG cards versus icon boxes on a rule), but the visual grammar is the same and the content overlaps. |
| 4 | "Byggt på erfarenhet" and "Teamet" repeat the same two people and "30 år" claims consecutively | **Confirmed** | Section 06 renders `team[].experienceYears` as large "30+ år" / "30 år" with names (`CredibilitySection.tsx`). Section 07 renders the same people, years and areas again (`TeamProfiles.tsx`). The bios repeat "30 års erfarenhet" a third time. |
| 5 | Numbering is overused | **Partly correct** | Visible: sections 01–08, flow cards 01–04, steps 01–04, "Ditt fokus" 01–04, "Roxems fokus" 01–05, strengths 01–03. That is six parallel numbering systems. "01 av 04" is **screen-reader-only** (`sr-only` in `ProcessSteps.tsx`), so it is not visible. |
| 6 | Cream/off-white alternate, but the difference is too subtle | **Confirmed** | `#F4F1EA` versus `#FBFAF6`: a luminance ratio of **1.08:1**. The order is paper → card → navy → paper → midnight → card → paper → card. |
| 7 | Final CTA and footer share the same dark green and merge | **Confirmed** | Both `bg-midnight` (`BookingCTA.tsx`, `Footer.tsx`) with no divider between them. The CTA's grid texture is masked to be strongest at its bottom edge, right where the footer starts. |
| 8 | H1 breaks into 4 lines at 1440 with "i ditt" alone; "intäktspotentialen" nearly touches the panel and the edge at 390 | **Confirmed**, and worse than stated | Lines at 1440: "Frigör / intäktspotentialen / i ditt / batterilager." The long word overflows its 14ch box by 114 px and comes within 31 px of the panel; at 1024 px the gap is **5 px**. At 390/375 it ends exactly at the content edge. At 320 it is **clipped** (see 1.3). The uncommitted `globals.css` (72 px, `hyphens:auto`) may change this; *unverified*. |
| 9 | Hero panel is smaller than the headline and its top is not aligned with the text | **Confirmed** | Panel 483 × 511 px versus text column 588 px wide (the H1 actually spans 702 px) × 690 px tall. `items-center` puts the panel top at y = 250, against the eyebrow at 161 and the H1 at 202 (`Hero.tsx`). |
| 10 | Hero trust row feels disconnected | **Partly correct** (factual, judgement call) | Three items with 6 px orange squares, 15 px mist text, `border-t` and 48 px gap below the CTAs, spanning only the text column (`Hero.tsx`). The description is accurate; whether it is "disconnected" is a design call. The squares do echo nothing else on the page. |
| 11 | "50 Hz" is ~136 px, larger than the 80 px H1 | **Confirmed** | 136 px measured (`OpportunitySection.tsx`, `clamp(5rem,4rem+5vw,8.5rem)`). 83.5 px at 390, where the H1 is 40 px. |
| 12 | Calculator results are only ~30 px | **Confirmed** | 30 px (28 px mobile), `CalculatorResults.tsx` `Figure`. |
| 13 | Right-aligned ~21 px intro paragraphs sit far from their headings and compete | **Partly correct** | 21 px (`type-lead`) in three sections. Horizontal gap to the heading: 136 px in 02 (`lg:col-start-9`), but only 32 px in 03 and 05. Bottom-aligned (`lg:items-end`), so the tops sit 8 to 57 px off the heading top. "Far" applies to 02. "Compete" is a judgement call: 21 versus 48 px is a clear step, but three lines of lead against two lines of heading carry similar visual weight. |
| 14 | Three families (Poppins, Inter, Geist Mono) and ~29 size/weight combos | **Confirmed** | Exactly **29** measured (36 with family). The display numerals use Inter while the headings use Poppins. |
| 15 | 10–11 px mono widely used; "Så hänger det ihop" is an H3 styled as a 12 px mono label | **Confirmed** | 31 visible Geist Mono text nodes at 10–11 px (hero axes, FrequencyBand, calculator limits/badges), plus the SVG labels. `<h3 className="type-label">` in `OpportunitySection.tsx`. |
| 16 | Buttons vary in size, height and border contrast | **Confirmed** (mostly systematic) | Heights 40 / 48 / 56 from one component with three sizes. Secondary borders are 2.2:1 on dark and **1.5:1** on light; primary has no border. The mobile menu CTA is a hand-written duplicate. The variation is deliberate but under-specified. |
| 17 | Icons vary; step icons ~14 px in 28 px boxes; step 4 icon orange for no clear reason | **Partly correct** | Sizes vary (14/16/20/24/26/32). The **step icons are 24 px in 48 px boxes**. The 14-in-28 boxes are the **FAQ plus icons**. Step 4 is orange-ink because of `last` in `ProcessSteps.tsx`, intentional as "the outcome" but unexplained in the UI. |
| 18 | Energy flow labels squeezed into ~30 px gaps and touching edges; 150–200 px empty space under the diagram | **Partly correct** | The gaps are **67 px**, not 30. But "ersättning" is 67 px wide and "kapacitet" 60 px, so the labels do fill the gaps edge to edge. Below the cards there are 187 px to the section end, but that is the return arrow plus the 11 px caption (52 px) plus the standard 134 px padding. No extra empty space, though the faint caption makes it read as empty. |
| 19 | FrequencyBand axis labels 49,9 / 50,0 / 50,1 are crowded | **Confirmed**, and worse on mobile | 4 px gaps at 1440. At 390 the labels **overlap**. 11 px (10 px below 640) `FrequencyBand.tsx`. |
| 20 | "Ditt fokus / Roxems fokus": 4 vs 5 rows, mismatched bottoms and top borders, disconnected paragraph | **Confirmed** | 4 versus 5 items. The column boxes are equal height, but the lists end at y = 5287 versus 5348 (61 px apart). The left column has the grid's 1 px ink top rule and no fill; the right has a 2 px orange bar on midnight. The summary paragraph sits 40 px below, outside the comparison, at a different width (`ValueProposition.tsx`). |
| 21 | No photography; team cards use "JM"/"JP" monograms | **Confirmed** | No `<img>`, no CSS background images, and no image files in the repo. Monogram fallback in `TeamProfiles.tsx`. |
| 22 | All visible text passes 4.5:1 | **Partly correct** | True for all meaningful text. **Exception:** the eyebrow index numerals 01–08 (`opacity-80` in `SectionHeading.tsx`) at 3.83 to 4.07:1. They are decorative and `aria-hidden`, but they are visible. Easy to fix by removing the opacity. |
| 23 | Several controls ~24 px high (kW/MW, FAQ plus, pause) | **Partly correct** | kW/MW **32 px**, pause **36 px**, FAQ icon 28 px. The FAQ hit area is the full 72 to 96 px `<summary>`, though. Nothing is 24 px, and all pass WCAG 2.2 AA (24 px), but kW/MW, pause and the 40 px header controls fall short of a 44 px target. |

**Additional findings not in the critique:**
- **A.** The hero clips its content at 320 px (see 1.3), caused by the min-content of the long word inside `overflow-hidden`. This is the most important mobile bug.
- **B.** At 1024 px the H1 comes within 5 px of the hero panel.
- **C.** `.section-y-sm`, `sage` and `sage-wash` are defined but unused, so they are available for step 3 without new tokens.
- **D.** Display numerals (50, 30+, calculator figures) use Inter 600; headings use Poppins 600.
- **E.** `Pending` boxes render in `next dev`. Visual QA must run on production builds.
- **F.** The page is about 20 screens long on mobile, and the calculator, the main conversion tool, starts 5.4 screens down.

### 1.5 File map for steps 2–7

**Step 2: design system (type scale, buttons, icons, spacing tokens, touch targets)**
- `src/app/globals.css`: `@theme` tokens, `.type-*`, `.section-y*`, `.range` thumb, `.faq-item`. *Coordinate with the uncommitted type changes first.*
- `src/components/ui/Button.tsx`: sizes, secondary border contrast, maybe merge the mobile menu CTA.
- `src/components/ui/icons.tsx`, plus icon call sites (`ProcessSteps`, `FAQAccordion`, `EnergyFlowDiagram`, `CalculatorResults`, `BookingCTA`).
- `src/components/ui/SectionHeading.tsx`: eyebrow, index opacity (contrast).
- `src/components/calculator/fields.tsx`: kW/MW toggle height. `FrequencyVisualization.tsx`: pause button height.
- `src/components/layout/MobileNavigation.tsx`, `Header.tsx`: hand-written button styles.
- **Risk:** `globals.css` type classes and `ButtonLink` affect every page. Check `/tjansten`, `/marknaden`, `/om-oss`, `/kontakt`, `/integritetspolicy` and `not-found` after every change.

**Step 3: structure and rhythm (consolidation, numbering, backgrounds, spacing, heading/intro)**
- `src/app/page.tsx` (section order).
- `src/components/home/OpportunitySection.tsx` + `ProcessSteps.tsx` (merge or differentiate "Så hänger det ihop" / "Fyra steg").
- `src/components/home/CredibilitySection.tsx` + `TeamSection.tsx` (remove the duplicated 30 år claims).
- `src/components/ui/SectionHeading.tsx` (index numbers), `ValueProposition.tsx`, `MarketOverview.tsx`, `CalculatorSection.tsx`, `FAQSection.tsx` (heading/intro layout).
- `src/components/home/BookingCTA.tsx` + `src/components/layout/Footer.tsx` (separation).
- `globals.css` `.section-y` / `.section-y-sm` (tiered padding).
- **Risk:** `SectionHeading` is used by `PageIntro` (all inner pages) and `/om-oss`, and `BookingCTA` by three inner pages. Change the props or add variants rather than changing the defaults silently. Keep the anchor ids `#sa-fungerar-det`, `#berakna` and `#fraga-*` (used by nav, footer and hero links).

**Step 4: hero, 50 Hz display, calculator**
- `src/components/home/Hero.tsx`, `FrequencyVisualization.tsx`, `OpportunitySection.tsx` (50 Hz), `components/calculator/CalculatorSection.tsx`, `CalculatorResults.tsx`, `fields.tsx`, `RevenueCalculator.tsx`.
- **Risk:** the calculator logic lives in `src/lib/calculator/engine.ts` / `assumptions.ts` and must not change; edit presentation only. `useAnimatedNumber` drives the figures. `buildSnapshot`/`saveSnapshot` (`lib/calculator/lead.ts`) pass values to `/kontakt`, so keep `onRequest`. The animation depends on `.trace-track` keyframes, `data-paused` and `vectorEffect="non-scaling-stroke"`. The 320 px clipping (finding A) must be fixed here; `min-w-0` on the grid column plus hyphenation is the likely route.

**Step 5: diagrams and responsibility comparison**
- `src/components/diagrams/EnergyFlowDiagram.tsx` (hard-coded SVG geometry), `FrequencyBand.tsx`, `MarketTimescale.tsx`, `src/components/home/ValueProposition.tsx`.
- **Risk:** `FrequencyBand` and `MarketTimescale` are also used on `/marknaden` (`FrequencyBand` with the default light tone; the `tone="dark"` variant is currently unused). Verify `/marknaden` after every change. Keep the `role="img"` `aria-label`s accurate if the content changes. The SVK source links are required attribution.

**Step 6: photography and team section**
- `src/content/team.ts` (`portrait`, `title`, `linkedinUrl`), `src/components/team/TeamProfiles.tsx`, `TeamSection.tsx`, `CredibilitySection.tsx`, new folder `public/team/` (does not exist yet). Possibly `next.config.ts` if remote images are used. Prefer local files.
- **Risk:** `TeamProfiles` also renders on `/om-oss`, and `content/team.ts` is read by `/kontakt`. **Blocked on client assets** (see 1.6). Without them, improve the monogram treatment only. No stock photos of "the team" and no generated portraits.

**Step 7: mobile, accessibility, validation, final report**
- All of the above at 320/375/390/768/1024/1440. Run `npm run check` (or `npx next build --webpack` in the sandbox). Remeasure the table in 1.3. Re-run the contrast script. Check reduced motion, keyboard focus and the FAQ without JS.
- **Tooling note:** to measure a local build, the sandbox must allow local port binding (`sandbox.network.allowLocalBinding: true`), or the owner runs `npm run start` themselves; otherwise measure a pushed deployment.

### 1.6 Assets and facts needed from Roxem

**Needed before step 6 (photography/team):**
1. **Portraits of Johan Magnusson and Jonas Palmér** with publishing rights. Ideally the same setting, light and crop (4:5, at least 1200 px tall). The existing portrait from Mariestadstidningen needs the newspaper's permission or a replacement.
2. **Real installation photos**: batteries, containers or sites that Roxem manages or has validated, with permission from the site owner and the photographer, and a statement of what each photo shows. Without these, no installation photography is used.
3. **Titles** for Johan and Jonas.
4. Optional: LinkedIn URLs (company and people).

**Needed for content consolidation (steps 3–5):**
5. Confirmation of the four-step onboarding process (`content/process.ts`).
6. Confirmation of the "Ditt fokus / Roxems fokus" split (`ValueProposition.tsx`), and whether the lists can be made equal or merged.
7. Any verified metrics (MW under management, number of batteries, prequalified markets), real customer cases or partners. All are currently hidden because they are `null`. Without them, section 06 has only the team years and three strengths to work with.
8. Whether the first call is free (`BookingCTA` Pending note).
9. **Official logo as SVG.** The current logo is a code recreation.

**Already listed in `docs/CONTENT-DEPENDENCIES.md`, still open and outside this redesign:** legal
company name and org. number, privacy policy details, the customer portal URL after the domain
move, form delivery, phone number, booking URL and the revenue dataset for the calculator.

### 1.7 Step 1 summary

- **Done:** repository confirmed; codebase mapped; baseline measured against the production
  deployment (`0cc1389`) at 1440/1024/768/390/375 (320 only partly, because the emulator floors
  `innerWidth` at 361 px, but the clipping was visually confirmed); all 23 critique points verified;
  file map and asset list written.
- **Not done:** saved full-page screenshots (sandbox). Run `docs/baseline/capture.sh` outside the
  sandbox. Local-build measurements were not possible (port binding blocked).
- **Source files changed:** none. Only `docs/redesign-log.md` and `docs/baseline/capture.sh` were added.
- **Open questions for the owner:**
  1. Commit or discard the uncommitted `globals.css` / `opengraph-image.tsx` / `README.md` changes before step 2?
  2. Allow local port binding in the sandbox so later steps can measure local builds?
  3. When can Roxem deliver portraits and installation photos? Step 6 depends on them.
