# Browser tests

This project path uses Playwright to exercise the scorecard through the browser. The cases cover five-player turn progression, the all-zero gutter game, one pin per roll, and five pins per roll (spares).

```sh
npm install
npx playwright install chromium
npm test
```

The configured web server serves the repository root at `http://127.0.0.1:4173`; the application entry point is `/frontend/`.
