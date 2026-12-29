# Wordathon Design System Archive

Reference exports from Stitch for the Wordathon UI redesign.

## Canonical Spec
- **[DESIGN.md](../../DESIGN.md)** — Authoritative color tokens (light & dark), typography (`Mulish`, `Instrument Sans`, `Spline Sans Mono`), spacing, radii, elevation, motion, and voice/copy guidelines.
- **[agent-redesign-prompt.md](agent-redesign-prompt.md)** — Original coding-agent redesign brief and component mapping.
- **Runtime implementation:** [src/theme.js](../../src/theme.js), [src/index.css](../../src/index.css), [index.html](../../index.html).

## Screen References (`screens/`)

| Screen | Reference Export | App Views / Components |
| :--- | :--- | :--- |
| **Landing** | [screens/landing/code.html](screens/landing/code.html) · [screen.png](screens/landing/screen.png) | `src/views/LandingPage.js` |
| **Join Room** | [screens/join-room/code.html](screens/join-room/code.html) · [screen.png](screens/join-room/screen.png) | `src/views/JoinPage.js`, `src/components/NicknameCard.js` |
| **Lobby** | [screens/lobby/code.html](screens/lobby/code.html) · [screen.png](screens/lobby/screen.png) | `src/views/GameRoom.js` (lobby), `src/components/InviteLinkCard.js`, `src/components/GameParameters.js`, `src/components/TopBar.js` |
| **Gameplay** | [screens/gameplay/code.html](screens/gameplay/code.html) · [screen.png](screens/gameplay/screen.png) | `src/components/Gameplay.js`, `src/components/Timer.js`, `src/components/ColoredLinearProgress.js` |
| **Round Summary** | [screens/round-summary/code.html](screens/round-summary/code.html) · [screen.png](screens/round-summary/screen.png) | `src/views/GameRoom.js` (summary), `src/components/WordCloud.js`, `src/components/ScoreBoard.js` |
| **Final Match** | [screens/final-match/code.html](screens/final-match/code.html) · [screen.png](screens/final-match/screen.png) | `src/components/EndDialog.js` |
| **Logo** | [screens/logo/screen.jpeg](screens/logo/screen.jpeg) | `src/logo.png`, `public/logo192.png`, `public/logo512.png`, `public/favicon.ico` |
