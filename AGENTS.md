# Wordathon — Agent Context & UI Guidelines

Mobile-first real-time multiplayer word game built with React, Vite, Material UI v6 (`@mui/material`), and Socket.io (backend lives in sibling repo `wordathon-server`).

## Design System (Single Source of Truth)
- **Read [DESIGN.md](DESIGN.md) before making any UI, styling, or copy changes.**
- Reference screens (HTML mockups + screenshots) and the original redesign brief are archived in **[docs/design-system/README.md](docs/design-system/README.md)**.
- Reuse centralized tokens and shared styles from **[src/theme.js](src/theme.js)** (`tokens`, `fonts`, `ease`, `monoNums`, `sectionCard`) and **[src/index.css](src/index.css)** rather than hardcoding colors, fonts, or radii.

### Non-Negotiable Visual Rules
- **Palette:** Light-paper ground (`#FAFCFF`), white surfaces (`#FFFFFF`), deep slate ink (`#021F29`), **Deep Cyan (`#00838F` / `#006872`)** for primary actions/highlights, and **Electric Orange (`#FF3D00` / `#B02700`)** sparingly for timers, `2X` bonus, and secondary callouts.
- **Typography:** `Mulish` (display & letter tiles), `Instrument Sans` (UI/body), `Spline Sans Mono` (`tabular-nums` for timers & scores).
- **Elevation & Shapes:** Flat surfaces with `1px` hairline borders (`#BDC9CA`), no heavy drop shadows; `12px` tiles, `18px` cards, capsule (`9999px`) buttons & word chips.
- **Mobile-first:** Target `390x844` cleanly with no horizontal overflow; preserve all Socket.io events, reconnect/player identity logic, and game state transitions.

## Verification
- Run `npm run build` before finishing changes.
