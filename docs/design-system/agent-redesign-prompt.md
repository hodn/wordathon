# Prompt for Your Coding Agent — Wordathon UI Redesign

Copy and paste the prompt below into your coding agent alongside the exported Stitch ZIP (`DESIGN.md`, `tailwind.config.js`, `components/`, `screens/`, and `images/wordathon_logo.jpg`).

---

```markdown
You are implementing the UI redesign for **Wordathon**, a mobile-first real-time multiplayer word game built with React, Vite, and Material UI v6 (`@mui/material`).

## 1. Design Inputs Provided
I am providing the exported Stitch design package containing:
- `DESIGN.md` — Color tokens, typography scale, spacing, radii, elevation, and motion rules.
- `tailwind.config.js` — Exact token values for colors, fonts, spacing, and border radii.
- `components/` — Reference HTML/CSS snippets (`button.html`, `card.html`, `chip.html`, `letter-tile.html`, `typography.html`).
- `screens/` — Reference HTML/Tailwind screens for every game state:
  - `screens/landing/Landing.html` → `src/views/LandingPage.js`
  - `screens/join-room/JoinRoom.html` → `src/views/JoinPage.js`
  - `screens/lobby/Lobby.html` → `src/views/GameRoom.js` (lobby state) + `src/components/InviteLinkCard.js` + `src/components/GameParameters.js`
  - `screens/gameplay/Gameplay.html` → `src/components/Gameplay.js` + `src/components/Timer.js` + `src/components/ColoredLinearProgress.js`
  - `screens/round-summary/RoundSummary.html` → `src/views/GameRoom.js` (round summary state) + `src/components/ScoreBoard.js` + `src/components/WordCloud.js`
  - `screens/final-match/FinalMatch.html` → `src/components/EndDialog.js`
- `images/wordathon_logo.jpg` — New Wordathon monogram logo.

## 2. Core Aesthetic & Brand Rules (Strictly Enforce)
- **Editorial-Arcade, NOT Childish:** Crisp, modern, high-contrast light mode. No cartoon thick black borders, no hard-offset drop shadows, no rounded bubble fonts (do not use Fredoka/Nunito), and no tilted letter blocks.
- **Strict 2-Color Brand Palette (from the original app):**
  - Primary Brand Cyan: `#00838F` (Primary container / CTA), with accessible dark teal `#006872` for text/icons and `#CDF8FF` tint surface (`#00363C` text on tint).
  - Secondary Electric Orange: `#FF3D00` (used sparingly for timer urgency, `2X` bonus badges, and leader/highlight accents), with `#B02700` for accessible text and `#FFEDE9` tint surface.
  - Neutral Surfaces: `#FAFCFF` background, `#FFFFFF` elevated cards, `#F2F6F7` / `#E7EFF1` / `#DCE6E8` surface containers, `#021F29` primary ink, `#3E494A` secondary ink, and `#BDC9CA` 1px hairline borders.
  - Do NOT introduce extra accent colors (no purple, indigo, or extra teal hues).
- **Typography (Google Fonts in `index.html`):**
  - Display / Headlines: `Mulish` (700, 800)
  - UI / Body / Labels: `Instrument Sans` (500, 600, 700)
  - Timers / Scores / Room Codes / Letter Tiles: `Spline Sans Mono` (700) with `tabular-nums`
- **Surfaces & Elevation:**
  - Flat, shadowless cards with `1px solid #BDC9CA` borders and `18px` (`rounded-lg`) radius.
  - Interactive letter tiles use `1px solid #BDC9CA`, subtle `shadow-sm`, and tactile press feedback (`scale(0.95)` on tap).

## 3. Logo Integration
- Replace the existing logo assets (`src/logo.svg`, `public/logo192.png`, `public/logo512.png`, `public/favicon.ico`) with the new `wordathon_logo.jpg` (or exported PNG/favicon derivatives).
- Update `src/components/TopBar.js` to match the shared top bar in `Lobby.html`, `RoundSummary.html`, `JoinRoom.html`, and `FinalMatch.html`: `32x32` rounded logo mark + `Wordathon` title on the left, and a `#CDF8FF` / `#00363C` monospace status pill on the right (`ROOM #...`, `ROUND X / Y`, `FINAL`).
- On `src/views/LandingPage.js`, render the logo at `80x80` (`rounded-lg`, `1px` border) centered in the hero header.
- Keep `src/components/Gameplay.js` focused on the compact live HUD (`You` score, `R2/5` + orange timer, `Opponent` score) without the brand logo bar.

## 4. Implementation Plan & Constraints
1. **Update `index.html` & `src/index.css`:** Load `Mulish`, `Instrument Sans`, and `Spline Sans Mono` from Google Fonts and set `#FAFCFF` as the page background.
2. **Update MUI Theme (`src/App.js` or theme config):** Map the `DESIGN.md` palette, typography (`fontFamily`), shape (`borderRadius`), and component overrides (`MuiCard`, `MuiButton`, `MuiChip`, `MuiTextField`, `MuiDialog`) so all MUI components inherit the new design tokens cleanly.
3. **Refactor Views & Components:** Update each view and component listed in Section 1 to match the layout hierarchy, spacing, and states shown in `screens/*.html`, while **preserving all existing WebSocket/Socket.io events, game state logic, routing, and props**.
4. **Verify:** Run `npm run build` and test all flows at mobile viewport (`390x844`) — Landing → Lobby → Gameplay → Round Summary → Final Match Podium — plus the Join Room invite flow. Fix any layout overflow, contrast, or responsiveness issues before finishing.
```
