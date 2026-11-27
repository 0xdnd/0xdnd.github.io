---
name: "Daniel Dayan (0xdnd) Cybersecurity Portfolio"
description: "Proof-first Crisp White-Navy cybersecurity engineering dossier with persistent dark-navy telemetry panels and a full Deep Black-Navy dark mode."
colors:
  cobalt-accent: "#1d4472"
  cobalt-deep: "#102b4d"
  cobalt-wash: "#e6eef8"
  dark-accent: "#8db4e2"
  dark-accent-strong: "#bdd6f5"
  dark-accent-soft: "#132a47"
  dark-ok-ink: "#9cc2ed"
  status-warn-bg: "#fef3c7"
  status-warn-ink: "#78350f"
  status-danger: "#b91c1c"
  dark-warn-bg: "#362709"
  dark-warn-ink: "#fcd34d"
  dark-danger: "#fca5a5"
  canvas-white: "#ffffff"
  canvas-tint: "#f4f6fa"
  surface-wash: "#edf2f8"
  nav-frosted-light: "rgba(255, 255, 255, 0.9)"
  ink-navy: "#132844"
  ink-slate: "#364c6b"
  ink-muted: "#4b6180"
  hairline-mist: "#d6e0ec"
  hairline-steel: "#9cb0c9"
  navy-panel: "#0a192f"
  navy-panel-elevated: "#112542"
  navy-panel-border: "#213a5e"
  navy-panel-ink: "#f1f5fb"
  navy-panel-soft: "#c5d4e8"
  navy-panel-muted: "#93accb"
  terminal-abyss: "#071324"
  terminal-header: "#0c1d36"
  terminal-border: "#1f3657"
  topo-canvas: "#f6f8fb"
  topo-node-active: "#e8f0fa"
  topo-wire: "#8ca0b8"
  dark-canvas: "#040a15"
  dark-canvas-alt: "#071020"
  dark-surface: "#0a1628"
  dark-surface-alt: "#11223b"
  dark-nav-frosted: "rgba(10, 22, 40, 0.9)"
  dark-ink-soft: "#c5d3e6"
  dark-ink-muted: "#92a7c4"
  dark-line: "#1c314f"
  dark-line-strong: "#375680"
typography:
  display:
    fontFamily: "Archivo, Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 3.15vw, 2.95rem)"
    fontWeight: 900
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.9rem, 3.8vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 800
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "14px"
  lg: "18px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "28px"
  xl: "30px"
  2xl: "72px"
components:
  button-primary:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-accent}"
    textColor: "{colors.canvas-white}"
  button-secondary:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
    height: "46px"
  button-secondary-hover:
    backgroundColor: "{colors.cobalt-wash}"
    textColor: "{colors.cobalt-deep}"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "44px"
  filter-chip-active:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.canvas-white}"
  input-field:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.sm}"
    padding: "11px 14px"
    height: "46px"
  project-case-study:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-navy}"
    padding: "28px 0 0"
  contact-pane:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.lg}"
    padding: "30px"
  terminal-dossier:
    backgroundColor: "{colors.terminal-abyss}"
    textColor: "{colors.navy-panel-soft}"
    rounded: "{rounded.md}"
    padding: "18px"
  dossier-drawer:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.md}"
    padding: "14px 20px"
  nav-bar:
    backgroundColor: "{colors.nav-frosted-light}"
    textColor: "{colors.ink-navy}"
    height: "66px"
    padding: "0 28px"
  nav-resume:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
---

# Design System: Daniel Dayan (0xdnd) Cybersecurity Portfolio

## Overview

**Creative North Star: "The Crisp Technical Dossier"**

This design system treats a cybersecurity portfolio like a printed technical brief paired with live telemetry instruments. The default Crisp White-Navy surface places high-contrast deep navy typography on pure white paper, structured by 1px hairline grids and flat top-ruled case studies rather than nested card cages. Persistent dark-navy surfaces are reserved exclusively for technical artifacts—the hero terminal dossier, ZeroBox workspace frame, platform icon badges, semantic table headers, and the direct-contact panel—so evidence reads immediately like a real operational console.

A full-parity Deep Black-Navy dark mode flips the surrounding page into an obsidian navy ground with ice-blue accents while preserving WCAG 2.1 AA contrast (>= 4.5:1) across every text, border, and semantic state. Verified operational statuses, live availability dots, and terminal `[ok]`/`[live]` telemetry signals are strictly unified in cobalt and ice-blue (`#1d4472` / `#8db4e2` / `#9cc2ed`) with zero green accents. Motion is restrained and tactile: fast 150ms–210ms ease-out state changes gated to pointer devices, accompanied by complete `prefers-reduced-motion` suppression.

Confirmed visual rejections: no dark-only neon/matrix hacker clichés, no green terminal or status accents, no nested card boxes inside cards, and no decorative status badges without verified operational data.

**Key Characteristics:**
- Crisp White-Navy default polarity with a persistent Deep Black-Navy dark mode toggle and zero green palette tokens
- 1px hairline ledger grids (`gap: 1px` on hairline backgrounds) and flat top-ruled case studies with zero nested card wrappers
- Segmented pill navigation rail (`#f4f6fa` track, elevated `#ffffff` active scroll-spy pill) paired with a sticky scroll-elevated header and Resume pill CTA
- Persistent dark-navy telemetry containers for terminal output, table headers, and contact channels
- Architectural display headlines (`Archivo`), neutral readable prose and UI labels (`Public Sans`), and strict monospace identifiers (`JetBrains Mono`)

## Colors

The palette pairs high-contrast deep navy ink and cobalt/ice-blue action and verified-status accents on crisp white paper with persistent dark-navy telemetry surfaces and amber/crimson alert signals.

### Primary
- **Cobalt Accent** (`#1d4472`): Unified primary interactive and positive-signal accent in light mode—used for hero headline second-line emphasis, active topology tabs, inline links, timeline accents, verified status notes (`--ok-ink`), live availability dot (`--dot-signal`), topology VPN/accent wires (`--topo-wire-accent`, `--topo-wire-vpn`), and primary button hover states.
- **Deep Cobalt** (`#102b4d`): High-contrast hover text color for secondary buttons and navigation wordmark emphasis in light mode.
- **Cobalt Wash** (`#e6eef8`): Subtle tinted surface fill for secondary button hover states and positive status washes (`--ok-bg`) in light mode.
- **Ice Blue Accent** (`#8db4e2`): Dark-mode primary accent (`--accent`), dark-mode live indicator (`--dot-signal`), dark-mode topology wires, and terminal prompt/signal color (`--term-blue`, `--term-signal`), pairing with `#bdd6f5` (`--accent-strong`), `#9cc2ed` (`--ok-ink` dark), and `#132a47` (`--accent-soft` / `--ok-bg` dark) for hover, active, and verified states.

### Secondary
- **Caution Amber** (`#78350f` on `#fef3c7` wash, dark `#fcd34d` on `#362709`): Medium-difficulty tags and in-progress certification labels.
- **Alert Crimson** (`#b91c1c`, dark `#fca5a5`): Validation error borders and status messages.

### Neutral
- **Pure Paper & Tinted Canvas** (`#ffffff` ground/surface, `#f4f6fa` secondary background and desktop nav rail track, `#edf2f8` washed surface): Clean, low-glare reading surfaces for light mode, topped by a frosted header (`rgba(255, 255, 255, 0.9)`).
- **Deep Navy Ink Scale** (`#132844` primary ink and primary CTA fill, `#364c6b` body prose, `#4b6180` muted metadata): High-legibility text hierarchy against white and tinted grounds.
- **Hairline Mist & Steel** (`#d6e0ec` structural rules, `#9cb0c9` input/button borders): 1px dividers, table borders, and hairline grid seams.
- **Persistent Navy Panel & Terminal** (`#0a192f` panel, `#112542` elevated control, `#213a5e` border, `#071324` terminal abyss, `#0c1d36` terminal header, `#1f3657` terminal border, `#f1f5fb` / `#c5d4e8` / `#93accb` text): Mode-invariant dark-navy instrument surfaces used for the hero terminal, project preview frame, table headers, and contact sidebar.
- **Deep Black-Navy Dark Mode** (`#040a15` ground, `#071020` alt ground, `#0a1628` card surface, `#11223b` washed surface, `#f1f5fb` / `#c5d3e6` / `#92a7c4` ink scale, `#1c314f` / `#375680` borders): Low-luminance nocturnal theme preserving exact contrast ratios.

### Named Rules
**The Contrast-First Dual Polarity Rule.** Every foreground/background token pair across both light and dark themes must maintain at least 4.5:1 WCAG 2.1 AA contrast; never introduce mid-tone gray text on tinted surfaces without verifying contrast.

**The Persistent Navy Telemetry Rule.** Technical console artifacts—the hero terminal dossier, screenshot frame, semantic table headers, and contact link panel—stay grounded in deep navy (`#071324`–`#0a192f`) regardless of page theme so operational proof remains visually anchored.

**The Monochrome Cobalt Signal Rule.** Positive telemetry, availability indicators, IPsec VPN paths, and verified status notes share the cobalt/ice-blue accent ramp (`#1d4472` light, `#8db4e2`/`#9cc2ed` dark) rather than introducing green accents.

## Typography

**Display Font:** `Archivo` (with `Public Sans`, `system-ui`, `-apple-system`, `sans-serif`)
**Body Font:** `Public Sans` (with `system-ui`, `-apple-system`, `sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (with `ui-monospace`, `SFMono-Regular, Menlo, monospace`)

**Character:** Heavyweight geometric `Archivo` headings create crisp architectural authority, balanced by `Public Sans` across all narrative prose and UI labels for effortless scanning, while `JetBrains Mono` is reserved strictly for terminal streams, code snippets, IP specs, stack lines, and the `>_` brand mark.

### Hierarchy
- **Display** (`900`, `clamp(2rem, 3.15vw, 2.95rem)`, `1.06` line-height, `-0.035em` tracking): Hero statement (`h1`), with an `800`-weight cobalt second line for dual Blue/Red emphasis.
- **Headline** (`800`, `clamp(1.9rem, 3.8vw, 2.5rem)`, `1.08` line-height, `-0.03em` tracking): Top-level section headings (`h2`), paired with a `58ch` max-width subtitle.
- **Title** (`800`, `1.04rem`–`1.85rem`, `1.18`–`1.35` line-height, `-0.015em` to `-0.025em` tracking): Featured project titles (`1.85rem`), standard project case studies (`1.65rem`), experience steps (`1.2rem`), and capability/platform headings (`1.04rem`–`1.08rem`).
- **Body** (`400`, `1rem`, `1.65`–`1.72` line-height): Narrative paragraphs and UI/label metadata (`Public Sans` `0.8125rem`–`0.96rem`) constrained to `52ch`–`68ch` line lengths.
- **Label** (`600`–`700`, `0.8125rem`, `1.5` line-height): `JetBrains Mono` reserved strictly for terminal prompts/output, inline `code`, `.mono` contact handles, preview header bars, stack summary lines, platform badges, SVG topology text, and `.spec-row dd` technical configurations.

### Named Rules
**The Tabular Proof Rule.** Every numeric metric—visitor counts, lab hours, rooted machines, curriculum hours, and timeline dates—must set `font-variant-numeric: tabular-nums` so columns and ledger cells align cleanly.

**The Strict Mono Boundary Rule.** Reserve `JetBrains Mono` exclusively for terminal streams, commands, IPs, hostnames, code identifiers, stack lines, and the `>_` logo; set all prose labels, UI filter chips, table headers, and timeline metadata in `Public Sans`.

## Layout

Content sits inside a centered `1180px` maximum container (`--wrap-max`) with `28px` horizontal padding on desktop (`20px` at `<= 760px`, `16px` at `<= 560px`). Sections breathe with `72px` top padding and terminate in full-bleed `1px solid var(--line)` hairline dividers (`68px` top margin).

Major bands use balanced asymmetric two-column CSS grids: `1.06fr / 0.94fr` in the hero (`40px` gap), `1.35fr / 1fr` in About (`44px` gap), `1fr / 1.1fr` in section headers (`14px 36px` gap), and `1.08fr / 0.92fr` for the two side-by-side Contact panes (`20px` gap). Multi-cell matrices—hero stats, skills, project problem/built/result blocks, lab platforms, certifications, and topology spec lists—avoid outer card margins by using `1px` gaps over a `var(--line)` background bounded by top and bottom hairlines. Project case studies stack with `48px` gaps separated by top hairline rules (`28px` top padding, zero outer card box).

Responsive breakpoints collapse grids smoothly:
- **`<= 960px`**: Hero, section headers, About, topology zone panels, and project 3-block grids stack to 1 column; the HTB module grid narrows from 3 columns to 2.
- **`<= 760px`**: Header wraps with `.nav-links` ordered third (`order: 3`), stripping the desktop pill rail into a top-bordered stacked mobile menu with `44px` `8px`-radius links; skills, platform grid, certification grid, and contact panes stack to 1 column; traffic metrics and topology tabs form 2-column grids; the unboxed attack-to-detection table transforms rows into labeled block cards with `0.8125rem` labels.
- **`<= 560px`**: Container padding tightens to `16px`; `.nav-resume` hides from the header bar; module grids and topology spec rows collapse to 1 column; contact panes compact to `20px 18px` padding.

## Elevation & Depth

This system uses a **flat hairline baseline with selective structural shadows**. Capability matrices, hero stats, about ledgers, project case studies, and certification grids sit completely flat on the canvas separated only by `1px` hairline rules. Depth is reserved strictly for scrolled navigation elevation, active nav pills, primary CTAs, the semantic attack-to-detection table, the two side-by-side contact panes, and dark-navy signature instruments.

### Shadow Vocabulary
- **Subtle Container Lift** (`--shadow-sm`: `0 1px 2px rgba(15, 34, 61, 0.05), 0 4px 12px rgba(15, 34, 61, 0.05)` light; `0 1px 2px rgba(0, 0, 0, 0.35), 0 4px 14px rgba(0, 0, 0, 0.28)` dark): Grounds the unboxed semantic attack-to-detection table, the active scroll-spy nav pill (`[aria-current="location"]`), and the sticky header once scrolled (`:root[data-scrolled="true"] .nav-wrap`).
- **Card Elevation** (`--shadow-card`: `0 1px 3px rgba(15, 34, 61, 0.04), 0 10px 28px rgba(15, 34, 61, 0.07)` light; `0 2px 4px rgba(0, 0, 0, 0.3), 0 12px 30px rgba(0, 0, 0, 0.34)` dark): Lifts the two side-by-side contact panes off the canvas.
- **Instrument Depth** (`--shadow`: `0 20px 48px rgba(7, 19, 36, 0.16), 0 2px 8px rgba(7, 19, 36, 0.06)` light; `0 24px 56px rgba(0, 0, 0, 0.56)` dark): Anchors dark-navy showcase artifacts—the hero terminal dossier and ZeroBox screenshot frame.
- **Action Button Shadow** (`--shadow-btn`: `0 6px 18px rgba(15, 34, 61, 0.14)` light; `0 8px 22px rgba(0, 0, 0, 0.32)` dark): Gives primary CTA buttons subtle tactile weight.

### Named Rules
**The Hairline Before Shadow Rule.** Default to `1px solid var(--line)` borders and `1px` hairline grid seams to divide content; apply `box-shadow` only to scrolled navigation, active nav pills, primary CTAs, the semantic table, side-by-side contact panes, and dark-navy instrument frames.

## Shapes

The system uses a disciplined four-step radius scale paired with crisp `1px` borders:
- **Small controls (`8px` / `--radius-sm`)**: Brand icon badge (`.nav-logo .mark`), mobile nav drawer links, form inputs/textareas, module cards, platform icon badges, and footer links.
- **Medium instruments (`14px` / `--radius`)**: Hero terminal dossier, ZeroBox preview frame, semantic table, expandable drawers, topology wrappers, and syllabus curriculum box.
- **Large panes (`18px` / `--radius-lg`)**: Side-by-side contact form and dark-navy contact sidebar panes.
- **Full pill (`999px` / `--radius-pill`)**: Desktop `.nav-links` pill rail and links, `.nav-resume` CTA, primary and secondary `.btn` CTAs, `.icon-btn` toggles, `.term-copy-btn`, `.filter-bar` and `.filter-btn` chips, skip link, live availability dot, timeline step markers, and syllabus progress bars.

Interactive focus rings use a crisp `2px solid var(--accent)` outline with `3px` `outline-offset` across every interactive control, never clipped by `overflow: hidden`.

## Components

### Buttons
Tactile, pill-shaped actions with a minimum `46px` height (`40px` for `.nav-resume`, `44px` for icon controls) and `scale(0.97)` active press feedback.
- **Shape:** Full pill (`999px` radius).
- **Primary:** Solid deep navy fill (`#132844` light / `#f1f5fb` dark) with inverted ink (`#ffffff` / `#040a15`), `11px 22px` padding, `700` weight, and `--shadow-btn`.
- **Hover / Focus:** Transitions `background-color`, `border-color`, `color`, and `transform` in `150ms` `cubic-bezier(0.23, 1, 0.32, 1)`. Primary hover shifts fill to `--accent` (`#1d4472` / `#8db4e2`); focus draws a `2px` `--accent` ring at `3px` offset.
- **Secondary / Text Link / Icon:** Secondary buttons sit on `--surface` with `1px solid var(--line-strong)` and wash to `--accent-soft` on hover. Inline text links keep `44px` hit height with `1.5px` underlined weight. Theme and mobile menu icon buttons are `44px × 44px` circular pills on `--surface-2` with `1px solid var(--line)`.

### Chips
Pill-shaped segmented filter controls inside expandable dossier drawers.
- **Style:** Grouped inside a `4px`-padded `--surface` pill bar (`1px solid var(--line)`, `999px` radius). Inactive chips are transparent with `--ink-slate` text (`Public Sans`), `8px 16px` padding, and `44px` minimum height.
- **State:** Active chip (`aria-pressed="true"`) flips to solid `--btn` fill with `--btn-ink` text; pointer hover on inactive chips shifts background to `--surface-2` and text to `--ink`.

### Cards / Containers
Structured evidence containers following a strict zero-nesting rule.
- **Corner Style:** `0px` flat top-ruled case studies for `.proj` and hairline ledgers; `14px` (`--radius`) for the unboxed `.labs-table` and drawers; `18px` (`--radius-lg`) for the two side-by-side `.contact-form-pane` and `.contact-side` panes.
- **Background:** `--bg` (`#ffffff` / `#040a15`) for flat case studies and hairline `.pblocks` cells; `--surface` (`#ffffff` / `#0a1628`) for tables and the contact form pane; `--navy-panel` (`#0a192f`) for the dark-navy contact sidebar and table header row.
- **Shadow Strategy:** Hairline ledgers and project case studies use zero shadow; `.labs-table` uses `--shadow-sm`; `.contact-form-pane` and `.contact-side` use `--shadow-card`.
- **Border:** `1px solid var(--line)` (top hairline only on `.proj` items after the first).
- **Internal Padding:** `28px` top padding on `.proj` items, `20px 22px` on 3-column `.pblocks` cells, `30px` on desktop contact panes (`20px 18px` on mobile), and `15px 16px` on table cells.

### Inputs / Fields
Clean, high-contrast form fields designed for fast keyboard entry and immediate validation feedback.
- **Style:** `1px solid var(--line-strong)` stroke on `--bg` canvas, `8px` radius, `46px` minimum height (`118px` minimum on textareas), `11px 14px` padding, `1rem` body font.
- **Focus:** `2px solid var(--accent)` outline with `3px` offset (`150ms` ease-out border/background transition).
- **Error / Disabled:** Invalid fields (`aria-invalid="true"`) switch border to `--danger` (`#b91c1c` / `#fca5a5`) paired with a `0.8125rem` `role="alert"` error line; disabled submit buttons drop to `0.6` opacity with `cursor: not-allowed`.

### Navigation
Single-row sticky frosted header (`66px` height, `backdrop-filter: blur(14px) saturate(1.25)` over `--nav-bg` and `1px solid var(--line)` bottom border) that gains `--shadow-sm` elevation when `:root[data-scrolled="true"]`.
- **Brand Mark:** `JetBrains Mono` `0.92rem` (`700`) wordmark with a `28px × 28px` inverted `--btn` icon badge (`>_`, `8px` radius) and `--accent` surname highlight.
- **Segmented Pill Rail:** Desktop links live inside a `4px`-padded `--bg-2` pill rail (`1px solid var(--line)`, `999px` radius, `2px` gap). Links (`38px` height, `0 16px` padding, `0.875rem` `600` weight, `999px` radius) elevate into `--surface` with `--ink` text and `--shadow-sm` when marked `aria-current="location"` by scroll-spy; inactive links wash to `--surface-2` on hover and compress to `scale(0.97)` on press.
- **Actions & Mobile:** `.nav-actions` pairs a `40px`-tall `.nav-resume` pill button (`--btn` fill, `--accent` hover, hidden `<= 560px`) with the `44px × 44px` circular theme toggle. At `<= 760px`, `.nav-links` drops to `order: 3` behind the circular `.nav-toggle` button (`aria-expanded`).

### Signature Components
- **Dark-Navy Terminal Dossier:** Persistent `#071324` (`--term-bg`) console with `#0c1d36` header bar, `#1f3657` borders, `14px` radius, `--shadow`, pill-shaped `Copy` button (`32px` height, `Public Sans`), `JetBrains Mono` command/output stream (`--term-blue` prompts, `--term-cmd` commands, `--term-signal` `#8db4e2` status flags), and structured key-value footer.
- **Expandable Dossier Drawer:** Native `<details>`/`<summary>` disclosure (`14px` radius, `54px` summary row with rotating `18px` chevron over `210ms` ease-out) revealing `--bg-2` (`#f4f6fa` / `#071020`) inspection panels for the 32-module HTB transcript and ITQ curriculum bars.
- **Interactive Two-Site ITQ Topology:** Embedded `960×390` SVG architecture diagram on `--topo-bg` with clickable/keyboard-focusable zone nodes (`aria-pressed`), synchronized 4-tab bar (`44px` height, `Public Sans`), and hairline `spec-list` configuration rows (`Public Sans` keys, `JetBrains Mono` values).

## Do's and Don'ts

### Do:
- **Do** enforce WCAG 2.1 AA contrast (>= 4.5:1) across every foreground/background pair in both light and dark modes.
- **Do** preserve persistent dark-navy tokens (`#071324`–`#0a192f`) for terminal, preview frame, table header, and contact link panels across theme switches.
- **Do** gate hover states inside `@media (hover: hover) and (pointer: fine)` and honor `@media (prefers-reduced-motion: reduce)` by collapsing animation/transition durations to `0.01ms`.
- **Do** use `1px` hairline grid seams (`gap: 1px` on `var(--line)`) and flat top-ruled case studies instead of wrapping cards inside bordered/shadowed shells.
- **Do** keep all interactive targets (buttons, mobile nav links, filter chips, theme toggle, drawers) at `44px` minimum height (desktop pill rail links at `38px` inside the `48px` rail) for accessible touch and keyboard use.

### Don't:
- **Don't** introduce green accents or generic hacker-terminal clichés (neon lime matrix text on pure black `#000000`, scanline overlays, or glowing CRT borders).
- **Don't** nest bordered or shadowed cards inside project sections, tables, or contact shells.
- **Don't** use `JetBrains Mono` for UI labels, filter pills, table headers, or prose; keep monospace strictly for terminal output, code, IPs, stack lines, and the `>_` mark.
- **Don't** rely on `transition: all`; transition only explicit visual properties (`background-color`, `border-color`, `color`, `box-shadow`, `transform`) at `150ms`–`210ms`.
