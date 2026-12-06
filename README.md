# Playwright Automation

Practice project for end-to-end testing with [Playwright](https://playwright.dev) and TypeScript.

## Setup

You need Node.js 18 or newer.

```bash
npm install
npx playwright install      # downloads Chromium, Firefox and WebKit (first time only)
```

## Run the tests

| Command | What it does |
|---|---|
| `npm test` | Run every test on Chromium, Firefox and WebKit (headless) |
| `npm run test:chromium` | Run on Chromium only (fastest while writing tests) |
| `npm run test:headed` | Run on Chromium with the browser visible |
| `npm run test:ui` | Open UI mode: pick tests, watch them run, time-travel through each step |
| `npm run test:debug` | Step through a test with the Playwright Inspector |
| `npm run report` | Open the HTML report from the last run |
| `npm run codegen` | Record actions in a browser and generate test code |

Run one file: `npx playwright test tests/example.spec.ts`. Run tests whose name matches: `npx playwright test -g "has title"`.

## In VS Code

Install the recommended **Playwright Test for VS Code** extension (VS Code suggests it when you open this folder). Then use the **Testing** panel (flask icon) to run or debug any test with one click, and **Record new** to generate tests.

## Project layout

```
tests/                      Test files (*.spec.ts)
playwright.config.ts        Browsers, reporter, retries, base URL
.github/workflows/          GitHub Actions: runs the tests on every push and pull request
```

## Continuous integration

`.github/workflows/playwright.yml` runs the full suite on GitHub Actions for every push and pull request to `main`. The HTML report is uploaded as a build artifact.
