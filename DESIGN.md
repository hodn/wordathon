---
name: "Wordathon"
description: "A crisp, modern, upbeat design system for a fast-paced mobile multiplayer word-building game—vibrant and energetic without cartoon clichés."
---

## Overview

Wordathon is a fast-paced multiplayer mobile word game where players race head-to-head to build the longest and most words from a shared tray of letter tiles. The visual language pairs a clean white and cool-slate canvas (`#FAFCFF` / `#FFFFFF`) with the original two-color brand palette from the app: **Deep Cyan (`#00838F`)** for primary actions, headers, and word highlights, and **Electric Orange (`#FF3D00`)** used sparingly for timers, secondary actions, and key callouts. Surfaces rely on crisp `1px` hairline borders, geometric typography, and restrained color restraint so the playfield stays calm, sharp, and effortless to scan under time pressure.

The default theme polarity is **light mode**, keeping the playfield airy and crisp, with a deliberate deep-slate dark mode for late-night matches.

## Colors

A restrained light-paper ground (`#FAFCFF`) and deep slate ink (`#021F29`) keep the interface clean and uncluttered, anchored strictly to the original two-color palette:

- **Primary (`#00838F` Deep Cyan / `#006872`):** Drives primary CTAs, active word highlights, host badges, and key headers.
- **Secondary (`#FF3D00` Electric Orange / `#B02700`):** Used sparingly for the live countdown timer, secondary actions, and `2X` bonus indicators.
- **Neutrals & Soft Tints:** Clean white cards (`#FFFFFF`) and cool mist wells (`#EFF4F5`) with `1px` hairline borders (`#BDC9CA`) keep 85%+ of the screen calm and neutral.

```yaml
colors:
  brand-cyan: "#00838F"
  brand-orange: "#FF3D00"
  tile-ink: "#021F29"
  light:
    primary: "#006872"
    on-primary: "#FFFFFF"
    primary-container: "#00838F"
    on-primary-container: "#FFFFFF"
    primary-tint: "#CDF8FF"
    on-primary-tint: "#00363C"
    secondary: "#B02700"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFEDE9"
    on-secondary-container: "#621100"
    tertiary: "#304A55"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#E7F3F5"
    on-tertiary-container: "#19343E"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    success: "#006872"
    warning: "#B02700"
    danger: "#BA1A1A"
    background: "#FAFCFF"
    on-background: "#021F29"
    surface: "#FAFCFF"
    surface-dim: "#D9E5E6"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F6F7"
    surface-container: "#E7EFF1"
    surface-container-high: "#DCE6E8"
    surface-container-highest: "#D2DFE2"
    on-surface: "#021F29"
    surface-variant: "#E7EFF1"
    on-surface-variant: "#3E494A"
    outline: "#6E797B"
    outline-variant: "#BDC9CA"
    inverse-surface: "#19343E"
    inverse-on-surface: "#DFF4FF"
    inverse-primary: "#75D5E2"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#75D5E2"
    on-primary: "#00363C"
    primary-container: "#00838F"
    on-primary-container: "#FFFFFF"
    primary-tint: "#004F56"
    on-primary-tint: "#CDF8FF"
    secondary: "#FFB4A2"
    on-secondary: "#621100"
    secondary-container: "#8A1D00"
    on-secondary-container: "#FFEDE9"
    tertiary: "#AFCBD8"
    on-tertiary: "#19343E"
    tertiary-container: "#304A55"
    on-tertiary-container: "#DFF4FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    success: "#75D5E2"
    warning: "#FFB4A2"
    danger: "#FFB4AB"
    background: "#00161E"
    on-background: "#CBE7F5"
    surface: "#00161E"
    surface-dim: "#00161E"
    surface-bright: "#233D47"
    surface-container-lowest: "#001017"
    surface-container-low: "#021F29"
    surface-container: "#05232D"
    surface-container-high: "#122D38"
    surface-container-highest: "#1E3843"
    on-surface: "#CBE7F5"
    surface-variant: "#3E494A"
    on-surface-variant: "#BDC9CA"
    outline: "#879394"
    outline-variant: "#3E494A"
    inverse-surface: "#CBE7F5"
    inverse-on-surface: "#19343E"
    inverse-primary: "#006972"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A crisp three-voice geometric system replaces rounded novelty type with athletic, editorial clarity:

- **Display & Tile Letters (`Mulish`):** Heavy geometric sans-serif headings and tile letters with tight negative tracking deliver confident, modern game-show energy.
- **UI & Body (`Instrument Sans`):** A clean, legible neo-grotesque sans keeps word lists, rules, and controls razor-sharp on 390px mobile screens.
- **Timers & Scores (`Spline Sans Mono`):** Tabular monospace numerals keep live countdowns and point deltas rock-steady.

```yaml
typography:
  display-lg:
    fontFamily: "Mulish"
    fontSize: 44px
    fontWeight: 800
    lineHeight: 48px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Mulish"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.35px
  headline-md:
    fontFamily: "Mulish"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Mulish"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.15px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.25px
  mono-timer:
    fontFamily: "Spline Sans Mono"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  mono-score:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Designed mobile-first for a `390px` portrait viewport using a **4-column fluid grid** with `16px` page margins and `12px` gutters, scaling to an 8-column tablet layout (`768px`) and a centered `1120px` max-width container on desktop. Active gameplay splits cleanly into the compact top HUD, the middle word-list arena, and the bottom thumb-zone letter tray. All spacing derives from a **4px / 8px base unit**.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
  tile-gap: 8px
  card-pad: 16px
```

## Elevation & Depth

Surfaces are **flat and shadowless by default**, separated by tonal surface steps (`surface` → `surface-container-lowest` → `surface-container-low`) and **crisp 1px hairline borders** (`outline-variant`). There are no heavy dark outlines or cartoon offset shadows.

- **Interactive Letter Tiles:** Use a crisp 1px border paired with a subtle bottom lip (`shadow-sm`) and a snappy `90ms` scale-down (`active:scale-95`) on tap.
- **Featured Cards & Modals:** Rely on clean `1px` borders and generous internal padding rather than drop shadows.

## Shapes

Clean, architectural radii keep the UI modern and sharp: `12px` for letter tiles, `16px` for cards and panels, and `9999px` capsules for buttons and word chips.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 14px
  lg: 18px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, responsive, and understated—supporting rapid-fire tapping without decorative bounce.

- **What moves:** Letter tiles scale smoothly on tap (`90ms`), accepted word chips fade and slide into the arena (`200ms`), and sheets enter with smooth deceleration (`240ms`).
- **Restraint:** Honour `prefers-reduced-motion` and animate only `transform` and `opacity`.

```yaml
motion:
  tile-tap:
    duration: 90ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  word-submit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Sharp, upbeat, and sporting—like a great trivia or word-game host. Celebrate high-scoring plays concisely ("7-letter play • +18 pts") and keep invalid word feedback brief ("Not in word list").
- **Capitalisation:** Sentence case for UI labels and buttons; uppercase for letter tiles and compact multiplier tags (`2X`).
- **Terminology:** **Letter Tray**, **Word**, **Round**, and **Players**.
- **Button & action labels:** Direct verb phrases ("Create Game", "Play Word", "Share", "Start Game", "Ready").

## Components

- `components/button.html` — Primary, secondary, tertiary, destructive, icon, and with-icon buttons (`button-primary`, `button-secondary`, `button-tertiary`, `button-destructive`, `button-icon`, `button-with-icon`, `button-with-icon-secondary`)
- `components/typography.html` — Display, headline, title, body, label, and tabular mono levels (`typography-display`, `typography-headline`, `typography-title`, `typography-body`, `typography-label`, `typography-mono-timer`, `typography-mono-score`)
- `components/card.html` — Elevated, action, and interactive cards (`card-elevated`, `card-action`, `card-interactive-2`)
- `components/chip.html` — Action, filter, input, and with-icon word & badge chips (`chip-action`, `chip-filter-selected`, `chip-input`, `chip-with-icon`)
- `components/letter-tile.html` — Tactile letter tiles (`letter-tile-default`, `letter-tile-bonus`, `letter-tile-placed`, `letter-tile-used`)
