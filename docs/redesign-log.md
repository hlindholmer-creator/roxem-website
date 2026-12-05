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

---

## Step 2 — Design system foundations (2026-12-05)

Starting point: commit `43fdbb8` (the uncommitted `globals.css` / OG / README changes noted in
step 1 were committed as `1f0fb19` before this step, so they are part of the baseline here).

### 2.1 Tooling: how this step was rendered and measured

The sandbox still blocks local ports, headless Chrome and writing `.claude/launch.json`. To render
the **local production build** (not the deployed site), this step adds
`docs/tools/static-preview.py`: it takes `next build --webpack` output, inlines CSS, fonts and JS
into each prerendered page, gzip-packs it into a small loader and shows it in a same-origin
`srcdoc` iframe. The in-app browser opens `file:///…/out/preview/index.html` with **working
hydration** (calculator, FAQ, menu, animation). Notes for later steps:

- Reach the page via `document.getElementById('site').contentWindow`.
- Screenshots can show the previous frame: nudge-scroll (wheel down 1, up 1) before capturing.
- Viewport emulation is cleared whenever the pane width changes; set it again per batch.
- Links between pages do not navigate; compare hrefs instead.
- Late in this step the browser refused to open further local files (om-oss, integritetspolicy,
  404); see 2.9.

**Screenshots were not saved to `docs/step2/`**: the browser returns images to the agent only and
the sandbox blocks copying them or running headless Chrome. `docs/step2/capture.sh` produces the
1440/390 after-screenshots of the homepage, /tjansten and /marknaden outside the sandbox.

### 2.2 Font direction: **B — keep Poppins, strictly limited to H1/H2**

Both directions were rendered on the local build (hero and the cream section 01, 1440 px) by
switching the heading family in place:

- **A (Inter only):** Inter 600–650 with −0.035em tracking. Clean, but the hero headline turns
  into a generic SaaS headline; it loses the rounded, geometric character that sets Roxem apart.
  The existing Inter file only has the `wght` axis (no `opsz`), so display-optimised Inter would
  have meant switching font files.
- **B (Poppins H1/H2 only):** keeps the current Roxem voice. `layout.tsx` documents Poppins as the
  typeface of Roxem's own presentations, and the colour scheme comes from the same deck, so the
  pairing is part of the brand, not a web-only choice.

Chosen: **B**. Poppins is now used only by `.type-display`, `.type-heading-lg` and
`.type-heading-sm` (H1/H2). H3, card titles, FAQ questions, navigation and all UI use Inter.
The base rule that put Poppins on every `h1–h4` was removed, so the family always comes from a
token. No font dependency was added or removed (Poppins 500 is still loaded but now unused by text;
it can be dropped later if nothing needs it).

### 2.3 Token tables (all in `src/app/globals.css`)

**Type scale** (`--text-*` in `@theme`, one `.type-*` class per role):

| Token / class | Size | Family · weight | Line height | Tracking | Default colour role | Use |
|---|---|---|---|---|---|---|
| `caption` | 12 px | Inter 400 | 1.5 | 0 | secondary / muted | captions, footnotes, chart notes |
| `small` | 14 px | Inter 400 | 1.55 | 0 | secondary | secondary info, nav, footer, tables |
| `body` | 16 px | Inter 400 | 1.65 | 0 | secondary (primary for emphasis) | standard content (html default) |
| `body-lg` | 17 → 18 px | Inter 400 | 1.65 | 0 | secondary | prose blocks (`.prose-roxem`), key descriptions |
| `lead` | 18 → 21 px | Inter 400 | 1.55 | −0.006em | secondary | selected introductions |
| `heading-xs` | 20 px | Inter 600 | 1.35 | −0.012em | primary | H3, card titles, FAQ questions |
| `heading-sm` | 24 → 30 px | Poppins 600 | 1.2 | −0.018em | primary | H2 subsections (article sections, form titles) |
| `heading-lg` | 30 → 48 px | Poppins 600 | 1.12 | −0.024em | primary | section H2, inner-page H1 |
| `display` | 36 → 72 px | Poppins 600 | 1.08 | −0.028em | primary / on-dark | hero H1 (values unchanged) |
| `button` | 16 px | Inter 500 | 1.25 | −0.005em | per variant | every button |
| `label` (mono) | 12 px | Geist Mono 500, uppercase | 1.4 | 0.08em | accent (eyebrow) or secondary (panel label) | eyebrows, panel labels |
| `data-sm` (mono) | 12 px | Geist Mono 400, tabular | 1.4 | 0 | secondary | axes, ranges, indices, annotations |
| `data` (mono) | 14 px | Geist Mono 500, tabular | 1.4 | 0 | primary or accent | market identifiers, units |
| `data-display` | 56 → 80 px | Inter 600, tabular | 1 | −0.04em | primary | named exception: big figures |
| `data-unit` | 24 px | Inter 500 | 1 | −0.01em | accent | unit next to `data-display` |

Fluid values use `clamp()`; the hero `display` value is identical to before. Colour roles map to
the existing palette: primary = `ink` / `snow`, secondary = `ink-2` / `mist`, muted = `mist-2`
(dark only), on-dark = `snow`, accent = `orange-ink` (light) / `orange` (dark). The tokens also
exist as Tailwind utilities (`text-caption`, `text-small`, …) for responsive overrides.

`data-display` currently equals the "30+ år" figures (no visual change there). It is **not**
applied to the 50 Hz display (136 px) or the calculator figures (30 px); step 4 decides.

**Section spacing** (defined, not yet assigned; `.section-y` keeps the current
`clamp(4.5rem, 3rem + 6vw, 8.5rem)`, i.e. 72 → 134 px):

| Token | Mobile → desktop | Class |
|---|---|---|
| `--spacing-section-major` | 80 → 152 px | `.section-y-major` / `py-section-major` |
| `--spacing-section-standard` | 56 → 104 px | `.section-y-standard` |
| `--spacing-section-compact` | 44 → 72 px | `.section-y-compact` |

The unused `.section-y-sm` was removed (replaced by the three above).

**Internal spacing** (Tailwind utilities such as `mt-heading-intro`):

| Token | Value | Applied now |
|---|---|---|
| `eyebrow-heading` | 20 px | `SectionHeading`, `PageIntro` (same value as before) |
| `heading-intro` | 24 px | `SectionHeading` lead (same value as before) |
| `intro-content` | 40 → 64 px | not yet (step 3) |
| `component-gap` | 24 → 40 px | not yet |
| `block-gap` | 64 → 96 px | not yet |

**Interaction:** `--size-touch` 44 px; `.hit-area` (44 × 44 px minimum interaction area via
`::after`, visual size unchanged); `.focus-ring-within` (ring on a wrapper when a hidden control
inside has focus).

**Focus:** one `:focus-visible` style for every background: 2 px orange outline at 2 px offset over
a 2 px midnight band (`box-shadow`). The midnight band carries it on cream, white and orange
(14.2:1 / 15.4:1 / 6.6:1); the orange ring carries it on midnight and navy (6.6:1 / 5.6:1). Fields
keep their border change and get the same ring; the range thumb gets the same two-band ring. The
old per-context `.on-dark` focus rule is gone; `on-dark` classes remain in markup as harmless
context markers (no CSS uses them now).

### 2.4 Typography before / after

| Measure (homepage, 1440 px, visible HTML + SVG text) | Step 1 (`0cc1389`) | Before step 2 (`43fdbb8`) | After step 2 |
|---|---|---|---|
| Distinct size/weight combinations | 29 | 30 | **21** |
| …including family | 36 | 36 | **25** |
| Smallest visible text | 7.8 px | 7.8 px (f₀ subscript), 10 px mono | **12 px** |

The 21 remaining combinations at 1440 px: the scale roles (12/400, 12/500, 14/400, 14/500,
16/400, 16/500, 18/400, 20/600, 21/400, 48/600, 72/600) plus named exceptions: 12.2/400 (SVG
labels drawn to stay ≥ 12 px), 18/600 (inline `<strong>` in prose), 20.8/500 (logo wordmark),
21/600 (EnergyFlow SVG node titles, step 5), 24/500 (`data-unit`), 30/600 (calculator figures,
step 4), 36/500 (team monogram, step 6), 76.8/600 (`data-display`), 136/600 (50 Hz, step 4).

Supporting pages after (1440 px): /tjansten 12 combinations, /marknaden 15, /kontakt 10; minimum
12 px on all three. Smallest text at 390 px and 320 px: 12 px on the homepage, /tjansten and
/marknaden (SVG text measured at its rendered scale).

**Visible type changes to review:**
- Body copy is 16 px everywhere (was 17 px mobile / 18 px desktop). Prose blocks stay at 17 → 18 px
  via `.prose-roxem` (`body-lg`).
- Section H2 44 → 48 px. Inner-page H1 56 → 48 px (`heading-lg`). Article H2 on /tjansten,
  /marknaden and /integritetspolicy 44 → 30 px (`heading-sm`), which gives those long pages a
  clear H1 / H2 / H3 hierarchy (48 / 30 / 20).
- H3 card titles, team names, FAQ questions: Poppins 600 / Inter 500 → Inter 600 20 px.
- Navigation, footer, hero trust row: 15 → 14 px.
- 10–11 px mono raised to 12 px (hero panel axes, FrequencyBand, MarketTimescale, calculator
  ranges and badges). The f₀ subscript is now the label size (12 px) on a lowered baseline.

**Monospace restricted / headings fixed:**
- "Så hänger det ihop" (`h3`, was a 12 px mono label) → `heading-xs`.
- Calculator results panel title (`h3`, was a mono label) → `heading-xs`.
- Footer column headings (`h2`, were mono labels) → Inter 14/500 in `snow`.
- Mono kept only for eyebrows, panel labels, axes, units, market identifiers (FCR-N, aFRR…),
  indices and data values. Process-step, flow and list numbering still use mono `label`/`data-sm`
  (numbering itself is step 3).

### 2.5 Buttons

One system in `src/components/ui/Button.tsx`: `ButtonLink` (links), `Button` (`<button>`),
`buttonClasses()`, `Arrow`.

| | Standard | Compact |
|---|---|---|
| Height | 48 px (`min-h-12`) | 40 px ≥ 1024 px, 44 px below (`min-h-11 lg:min-h-10`) |
| Padding | 24 px | 16 px |
| Type | `.type-button` (16/500) | same |
| Radius / border | 4 px / 1 px on every variant | same |
| Icon | 16 px interface arrow, 8 px gap, nudges 2 px on hover | same |

Variants: `primary` (orange, midnight text 6.6:1), `secondary-light` (border `field`, 3.44:1 on
paper, was 1.5:1), `secondary-dark` (border `mist-2`, 6.06:1 on midnight, was 2.2:1),
`tertiary-light` / `tertiary-dark` (underlined text button). States: hover (colour/border), active
(1 px press), `focus-visible` (global ring), disabled / `aria-disabled` (50 % opacity,
not-allowed cursor). No gradients or shadows. Heights are minimums: on very narrow screens the
label may wrap instead of overflowing (only the calculator CTA at 320 px does, 58 px tall).

**Inventory: destinations before → after** (extracted from the built HTML of every page; all 33
rendered instances matched exactly):

| Where | Before | After | Destination / action (unchanged) |
|---|---|---|---|
| Header | primary `sm` 40 px | primary compact | `bookingHref` = `/kontakt#formular` (external + new tab when `bookingUrl` is set) |
| Mobile menu | hand-written orange link 56 px | `ButtonLink` primary standard, full width | same href; internal link still closes the menu |
| Hero | primary `lg` 56 + arrow | primary standard + arrow | `/#berakna` |
| Hero | secondary-dark `lg` 56 | secondary-dark standard | `/#sa-fungerar-det` |
| Calculator | `Link` + `buttonClasses(primary, lg)` | `ButtonLink` primary standard + arrow | `/kontakt#formular`, `onClick` → `saveSnapshot(buildSnapshot(…))` |
| Market (05) | secondary-dark `md` + arrow | secondary-dark standard + arrow | `/marknaden` |
| Team (07) | secondary-light `md` + arrow | secondary-light standard + arrow | `/om-oss` |
| BookingCTA (home, /tjansten, /marknaden, /om-oss) | primary `lg` + arrow / secondary-dark `lg` | primary / secondary-dark standard | `bookingHref` / `/kontakt` |
| /tjansten InlineCTA | secondary-dark `md` / primary `md` | standard | `/#berakna` / `bookingHref` |
| /marknaden sources | secondary-light `md` + arrow | standard | `/kontakt` |
| /kontakt "Boka en tid" (only with `bookingUrl`) | primary `md` + arrow, external | standard | `bookingUrl`, new tab |
| /kontakt form submit | hand-written orange `<button>` 56 px | `Button` primary standard, `type="submit"` | submits form; disabled + spinner while sending |
| /kontakt "Ta bort / Bifoga igen" (only with a calculator snapshot) | underlined text `<button>` 14 px | `Button` tertiary-light compact | toggles `includeCalc` |
| 404 | primary `md` + arrow / secondary-dark `md` | standard | `/` / `/kontakt` |

Not buttons, kept as controls: unit toggles, status segmented radio, pause/play, mobile menu
toggle, FAQ `<summary>`, header "Logga in" link, skip link.

### 2.6 Icons

`src/components/ui/icons.tsx`: every icon takes `size` — `"interface"` 16 px (default),
`"feature"` 20 px, or a number for diagram geometry. Stroke width is recalculated so every icon
draws ≈ 1.25 px regardless of size. New `FeatureIcon` (40 × 40 box, 20 px glyph, tones `light`,
`dark`, `accent`, `success`). New glyphs `IconArrowRight`, `IconChevronDown` replace the one-off
SVGs in `Button`, both selects and the FAQ toggle (now `IconPlus`). Same drawing style, no library.

Applied: process steps (48/24 → 40/20 FeatureIcon, timeline lines realigned), EnergyFlow mobile
list, contact success, all interface icons (lock, mail, phone, pin, calendar, LinkedIn, warn,
check, info, minus, pause/play, chevron, plus).

Orange removed where it carried no meaning: process step 4 (box and glyph), BookingCTA contact
icons (→ `mist`), /kontakt contact and calendar icons (→ `ink-2`). Orange kept where it means
something: Roxem's own node in the flow diagram (`accent`), calculator market-fit status and
warning icons, the pulse mark.

### 2.7 Touch targets (390 px, measured on the local build)

| Control | Step 1 | After |
|---|---|---|
| kW/MW, kWh/MWh toggles | 32 × 44 | visible 32 × 44, **interaction 44 × 44** (`.hit-area`); neighbours do not overlap (verified with `elementFromPoint`) |
| FAQ | whole `<summary>` 72–96 px, icon 28 px | whole row 94 px (390) / 72 px (1440), icon 32 px; click at the row edge opens it |
| Animation pause | 36 × 75 | visible 36 × 75, **interaction 44 × 75** |
| Calculator sliders | 44 px tall input, thumb 20 (WebKit) / 16 (Firefox) | 44 px tall input, **thumb 24 / 20** |
| Status toggle | 48 px | 48 px (174 px wide each) |
| Use-case select | 48 px | 48 px |
| Standard buttons | 48 / 56 | 48 |
| Header "Logga in" + compact button | 40 (desktop only) | 40 (desktop only; compact is 44 below 1024) |
| Mobile menu button | 44 | 44 |
| Mobile menu e-mail / login links | ≈ 27 | 44 |
| /kontakt "Logga in på kundsidan", team LinkedIn links | ≈ 26 | 44 |

### 2.8 Validation (all executed)

| Check | Result |
|---|---|
| `tsc --noEmit` | pass (run via `./node_modules/.bin/tsc`; `npx` tries the npm registry, which the sandbox blocks) |
| `eslint .` | pass |
| `next build --webpack` | pass, all 13 routes generated |
| Calculator, same script on before and after builds | identical: unit switch kW↔MW and kWh↔MWh (value and suffix convert), typed value → slider position, slider → text value, status radio, select, percent slider → output, validation message ("Ange ett värde mellan 10 och 50000 kW."), settled results `6,7 h · 0,6 MW · 7 446` and the same market-fit list |
| Keyboard (real key events) | ArrowRight ×3 on a slider 40 → 55 %; Space on MWh and Enter on kWh toggle the unit; Tab order effect slider → kWh → MWh; focus ring computes to orange outline + midnight band |
| FAQ | opens from the row edge, closes again (native `<details>`, no JS) |
| Animation | pause sets `data-paused="true"` and `animation-play-state: paused`; play resumes |
| Mobile navigation | opens (`aria-expanded`, panel visible, `main` inert), all 8 links correct, Escape closes and returns focus |
| Button destinations | 33/33 identical on all 7 pages (2.5) |
| Contrast, homepage 390 px (330 text nodes) and /tjansten, /marknaden, /kontakt 1440 px | no text below 4.5:1; lowest 5.6:1 (the eyebrow numerals that were 3.83:1 are fixed by removing `opacity-80`). Secondary button borders 6.06:1 dark / 3.44:1 light. Focus ring as in 2.3 |
| Horizontal overflow | homepage 0 at 320 / 375 / 390 / 1440, nothing clipped (hyphenation now breaks "intäkts-potentialen" at 320). /tjansten and /marknaden 0 at 320 / 390. /kontakt 0 at 320 |

Two pre-existing mobile overflows found and fixed with the smallest change:
1. **Calculator at 320 px** (41 px overflow before, from the no-wrap 56 px CTA): buttons now allow
   wrapping (`min-h` instead of fixed height).
2. **/marknaden and /tjansten at 390 px** (356 px overflow before): the table's
   `min-w-[44rem]` widened the single grid column. `min-w-0` on the article and aside lets the table
   scroll inside its own region, as intended.

### 2.9 Deferred to later steps

**Step 3 (structure)**
- Assign `.section-y-major/-standard/-compact` and the internal spacing tokens; remove ad hoc margins.
- Numbering (eyebrow 01–08, steps, lists) is untouched.
- "Så hänger det ihop" is now a real H3 (`heading-xs`); still sits directly above ProcessSteps.
- Inner-page H1 and section H2 are both 48 px on /om-oss; consider whether intros need more weight.
- `on-dark` classes are now unused by CSS and can be removed when sections are reworked.

**Step 4 (hero, 50 Hz, calculator)**
- `data-display` / `data-unit` exist; apply to the 50 Hz display (136 px, "Hz" 30/600) and the
  calculator figures (30/600; estimate range 20/600) as part of the recomposition.
- Calculator results title changed from a mono label to `heading-xs` (heading rule); review in the restyle.
- Hero buttons are 48 px (were 56). f₀ subscript is now 12 px. No clipping measured at 320 px any
  more; confirm when recomposing the hero.

**Step 5 (diagrams)**
- **FrequencyBand:** 12 px tick labels do not fit 0.1 Hz apart. Below 640 px only 49,5 / 50,0 / 50,5
  show; from 640 px all ticks except 50,0 (the orange centre line marks it). Rework the axis.
- **EnergyFlowDiagram:** the desktop SVG now starts at 1280 px (was 1024) so its labels render ≥ 12 px
  (labels 12.2 units, scale ≥ 0.988); 1024–1279 px use the vertical list. Connector labels switched
  from Geist Mono to Inter to fit the 66-unit gaps. Node titles (21 units) and icons (26) untouched.
- **PowerEnergyDiagram (/marknaden):** labels drawn at 12–15 viewBox units rendered at 4.5–7 px on
  phones (hidden until now by the overflow bug). The SVG now has `min-width: 40rem` (scale ≥ 1) and
  scrolls sideways in a focusable region below ≈ 700 px container width, including 1024–1279 px.
  Rebuild with HTML labels or responsive geometry.

**Step 6 (team)**
- Monogram (36/500 mono) untouched. Team bio now 16 px; "år" uses `data-unit`.

**Step 7 (final QA)**
- /om-oss, /integritetspolicy and the 404 page were **not rendered** in this step: the in-app
  browser refused to open further local files late in the session. They use the same shared
  components that were verified elsewhere, and the build passes, but they still need a visual
  check and an overflow/contrast pass.
- Table-of-contents links are ≈ 33 px tall (meets the 24 px AA minimum, not 44 px).
- Save after-screenshots with `docs/step2/capture.sh`.

### 2.10 Files

- Design system: `src/app/globals.css`, `src/components/ui/Button.tsx`, `src/components/ui/icons.tsx`,
  `src/components/ui/SectionHeading.tsx`.
- Migrated: every component in `src/components/{home,layout,calculator,diagrams,faq,team,contact}`,
  `src/components/ui/Pending.tsx`, `src/app/{kontakt,marknaden,om-oss,tjansten}/page.tsx`,
  `src/app/not-found.tsx`, `src/app/layout.tsx` (comment only).
- Tooling: `docs/tools/static-preview.py`, `docs/step2/capture.sh`.
- Logic untouched: `src/lib/**` (calculator engine, assumptions, lead snapshot, contact), content
  files, SEO, API route, analytics (none).

### 2.11 Open questions for the owner

1. Body copy is now 16 px (was 18 px on desktop) and prose 18 px. Happy with that density?
2. Poppins 500 is loaded but no longer used by any text. Drop it in a later step?
3. Run `docs/step2/capture.sh` to archive the after-screenshots.
