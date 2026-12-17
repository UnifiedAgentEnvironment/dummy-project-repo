# Lane Five Bowling Scorecard

This repository is the code checkout for the [Unified Agent Environment v2 project example](https://github.com/UnifiedAgentEnvironment/dummy-project-config). It contains a small, framework-free bowling scorecard and a Playwright suite in separate top-level project paths.

## Project paths

- `frontend/` contains the responsive scorecard in HTML, CSS, and ES modules. Five players enter their pin count one roll at a time.
- `playwright/` contains browser tests for the gutter game (all zeroes), one pin on every roll, and five pins on each roll (spares).

The interface owns presentation and input. `frontend/game.js` owns turn progression and scoring. Strike bonuses are the next prepared OpenSpec change.

To run the application locally, serve this repository root (for example, `python3 -m http.server 4173`) and open `/frontend/`. To run browser tests, see `playwright/README.md`.
