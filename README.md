# AI-Driven Refactor

From spaghetti code to Page Object Model (POM) using AI-assisted refactoring.

This project demonstrates how to use an LLM (Claude) to migrate legacy Playwright + TypeScript test scripts -- with hardcoded selectors, duplicated logic, and magic strings -- into a clean, scalable Page Object Model architecture.

## Prerequisites

- Node.js 18+
- npm

## Setup

```bash
git clone https://github.com/harold7910/ai-driven-refactor.git
cd ai-driven-refactor
npm install
npx playwright install chromium
```

## Project Structure

```
ai-driven-refactor/
  legacy/                          -- READ-ONLY spaghetti test scripts (23 tests)
    login.spec.ts
    dropdown.spec.ts
    dynamic-controls.spec.ts
    checkboxes.spec.ts
    javascript-alerts.spec.ts
    file-upload.spec.ts
  refactored/
    src/
      locators/                    -- CSS selector constants (one file per page)
      pages/                       -- Page Object classes (import from locators/)
      constants/                   -- Test data (credentials, expected messages)
      helpers/                     -- Shared utilities (custom waits)
      fixtures/                    -- Custom Playwright fixtures (auto-instantiate Page Objects)
    tests/                         -- Refactored test specs using fixtures (23 tests)
  test-data/                       -- Sample files for upload tests
  prompts.md                       -- AI prompts documentation (8 phases)
  playwright.config.ts             -- Two projects: legacy + refactored
```

## Running Tests

```bash
# Run all tests (legacy + refactored = 46 total)
npm test

# Run legacy tests only
npm run test:legacy

# Run refactored tests only
npm run test:refactored

# Run with visible browser
npx playwright test --headed

# Run a specific file
npx playwright test refactored/tests/login.spec.ts
```

## Architecture Decisions

### Locators separated from Page Objects

CSS selectors live in `src/locators/*.locators.ts` as string constants. Page Objects import them. If a selector changes on the page, you update it in one file without touching the Page Object logic or the tests.

### Fixtures replace beforeEach

Instead of manually instantiating Page Objects in `test.beforeEach()`, we use Playwright's `test.extend<T>()` to define custom fixtures. Each fixture creates the Page Object and navigates to the page automatically. Tests receive the page object as a parameter:

```typescript
// Instead of this:
test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();
});

// Tests use this:
test('...', async ({ loginPage }) => {
  await loginPage.login(username, password);
});
```

### Parallel execution with isolated contexts

`fullyParallel: true` is enabled in `playwright.config.ts`. Each test runs in its own browser context, ensuring complete isolation. No test depends on or is affected by another test's state.

## Prompts Documentation

See [prompts.md](prompts.md) for the complete set of AI prompts used in this refactoring, organized in 9 phases:

0. **Context Setting** -- Prime the AI with full project scope
1. **Identification** -- Analyze legacy code smells
2. **Extraction** -- Map selectors to Page Objects
3. **Architecture** -- Define folder structure
4. **Generation (Locators + POM + Fixtures)** -- Create the three code layers
5. **Generation (Tests)** -- Refactor test scripts using fixtures
6. **Validation** -- Verify behavioral equivalence
7. **Fix Failures** -- Diagnose and fix issues
8. **Documentation** -- Generate this README

Each prompt applies specific prompt engineering techniques: Context Priming, Role/Persona, Structured Chain-of-Thought, Few-Shot, Step-by-Step Decomposition, Structured Output, and Semi-Formal Reasoning.

## Tech Stack

- **Framework:** Playwright
- **Language:** TypeScript
- **Target site:** [The Internet - HerokuApp](https://the-internet.herokuapp.com)
- **AI tool:** Claude
- **Pages tested:** Login, Dropdown, Dynamic Controls, Checkboxes, JavaScript Alerts, File Upload
