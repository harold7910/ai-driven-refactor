# AI-Driven Refactor: Prompts Documentation

## Prompt Engineering Techniques Used

This document applies the following techniques, backed by recent research:

1. **Role/Persona Prompting**
   Assign an expert identity to the LLM to improve code quality.

2. **Structured Chain-of-Thought (SCoT)**
   Force step-by-step reasoning before generating output.

3. **Few-Shot Prompting**
   Provide concrete examples of the expected transformation.

4. **Step-by-Step Decomposition**
   Break the task into discrete sequential sub-prompts.

5. **Structured Output**
   Constrain output to specific formats (JSON, code blocks).

6. **Semi-Formal Reasoning**
   Verify equivalence through logical premises and conclusions.

7. **Context Priming / System Prompting**
   Provide the full project context upfront so the LLM makes informed
   decisions throughout all subsequent prompts.

**Important constraint:** All refactored code MUST be placed inside the `refactored/` folder.
The `legacy/` folder is read-only and must NOT be modified at any point during the process.

---

## Phase 0: Context Setting — Prime the AI with Project Context

> **Techniques applied:** Context Priming + Role/Persona

This prompt must be sent BEFORE any other prompt. It establishes the
project context so the AI understands the scope, constraints, and goals
across all subsequent interactions.

```
You are an expert test automation engineer specializing in Playwright
with TypeScript. You will help me refactor a legacy test suite into the
Page Object Model (POM) design pattern.

Here is the full context of the project:

PROJECT GOAL:
Migrate legacy "spaghetti" Playwright test scripts into a clean,
scalable POM architecture using AI-assisted refactoring.

TARGET SITE:
The Internet - HerokuApp (https://the-internet.herokuapp.com)
A public practice site for test automation with pages for login,
dropdowns, checkboxes, dynamic controls, JavaScript alerts, and
file uploads.

FRAMEWORK & LANGUAGE:
- Playwright (latest) with TypeScript
- Tests run with @playwright/test runner
- baseURL is configured in playwright.config.ts

CURRENT STATE:
I have 6 legacy test files in a legacy/ folder with 23 tests total.
These tests work but have the following intentional code smells:
- Hardcoded full URLs in every test
- CSS selectors repeated as inline strings
- Duplicated action sequences (e.g., login flow copy-pasted)
- waitForTimeout() calls instead of proper waits
- No beforeEach hooks — each test does its own setup
- Magic strings for credentials and expected messages

CONSTRAINTS:
- The legacy/ folder is READ-ONLY — never modify it
- All refactored code goes inside refactored/
- The refactored tests must have the exact same assertions and behavior
- Tests must run in parallel with isolated browser contexts
- Use fullyParallel: true in the Playwright config

ARCHITECTURE REQUIREMENTS:
- Locators: CSS selectors as string constants in src/locators/
- Pages: Page Object classes in src/pages/ that import from locators/
- Constants: Test data (credentials, messages) in src/constants/
- Helpers: Shared utilities (custom waits) in src/helpers/
- Fixtures: Custom Playwright fixtures in src/fixtures/ that
  auto-instantiate Page Objects — tests receive them as parameters
- Tests: Refactored specs in tests/ that import from fixtures

PAGES UNDER TEST:
1. Login (/login) — form submission, validation, logout
2. Dropdown (/dropdown) — select elements, default state
3. Dynamic Controls (/dynamic_controls) — async checkbox/input toggle
4. Checkboxes (/checkboxes) — check, uncheck, default state
5. JavaScript Alerts (/javascript_alerts) — alert, confirm, prompt
6. File Upload (/upload) — file upload, UI validation

Acknowledge this context and confirm you understand the project before
we proceed with the first task.
```

---

## Phase 1: Identification — Analyze Legacy Code Smells

> **Techniques applied:** Role/Persona + Structured Chain-of-Thought

```
You are a senior test automation architect with 10+ years of experience
in Playwright, TypeScript, and the Page Object Model (POM) design pattern.

I have the following legacy Playwright test script that uses hardcoded
selectors and contains multiple code smells. Analyze it step-by-step:

1. List every CSS selector used and count how many times each one is repeated
2. Identify duplicated code sequences (copy-pasted blocks)
3. Flag any anti-patterns (hardcoded waits, magic strings, missing hooks)
4. Classify each issue by severity (High / Medium / Low)
5. Suggest which selectors belong to the same page and should be grouped
   into a Page Object class

Here is the legacy test script:

<legacy-code>
import { test, expect } from '@playwright/test';

test('Verify user is redirected to secure area when logging in with valid credentials', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(1000);
  expect(page.url()).toContain('/secure');
  const flashText = await page.locator('#flash').textContent();
  expect(flashText).toContain('You logged into a secure area');
});

test('Verify error message is displayed when logging in with invalid username', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'invaliduser');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(1000);
  const flashText = await page.locator('#flash').textContent();
  expect(flashText).toContain('Your username is invalid!');
});

test('Verify user is redirected to login page when clicking logout', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(1000);
  expect(page.url()).toContain('/secure');
  await page.click('a[href="/logout"]');
  await page.waitForTimeout(1000);
  expect(page.url()).toContain('/login');
  const flashText = await page.locator('#flash').textContent();
  expect(flashText).toContain('You logged out');
});
</legacy-code>

Provide your analysis in this structured format:

<analysis>
  <selectors>
    <!-- List each selector, count, and suggested Page Object property name -->
  </selectors>
  <duplications>
    <!-- List each duplicated block and where it appears -->
  </duplications>
  <anti-patterns>
    <!-- List each anti-pattern with severity -->
  </anti-patterns>
  <recommendation>
    <!-- Suggested Page Object class name and methods -->
  </recommendation>
</analysis>
```

---

## Phase 2: Element Extraction — Map Selectors to Page Objects

> **Techniques applied:** Structured Output + Step-by-Step Decomposition

```
Based on the legacy test scripts below, extract every UI element
interaction and organize them into Page Object classes.

Follow these steps:
1. Parse each test file and extract all CSS selectors
2. Group selectors by the page URL they interact with
3. For each group, define a Page Object class with:
   - A descriptive class name (e.g., LoginPage, DropdownPage)
   - Properties: each selector as a named Locator
   - Methods: reusable action sequences (e.g., login, selectOption)

Return the result as JSON with this exact schema:

{
  "pageObjects": [
    {
      "className": "string",
      "pageUrl": "string (relative path)",
      "selectors": [
        {
          "propertyName": "string (camelCase)",
          "selector": "string (CSS selector)",
          "type": "string (input | button | link | text | select | checkbox)",
          "usedInMethods": ["string"]
        }
      ],
      "methods": [
        {
          "name": "string",
          "description": "string",
          "steps": ["string"]
        }
      ]
    }
  ]
}

Here are all 6 legacy test files:

[Paste the complete content of all legacy/*.spec.ts files here]
```

---

## Phase 3: Architecture — Define Folder Structure for Refactored Code

> **Techniques applied:** Role/Persona + Structured Output

```
You are a senior test automation architect. Based on the element extraction
from Phase 2, design a scalable folder structure for the refactored code
inside the refactored/ directory.

IMPORTANT: The legacy/ folder is READ-ONLY and must NOT be modified.
All new code goes exclusively inside refactored/.

Follow these principles:
- Separation of concerns: pages, tests, helpers, constants, locators, and
  fixtures in separate folders
- Scalability: structure should support adding more pages without restructuring
- Reusability: shared utilities (waits, assertions) in a helpers folder
- Locator isolation: CSS selectors must be defined as string constants in
  locator files (refactored/src/locators/), NOT inside Page Objects. Page
  Objects import locators from these files. This allows changing a selector
  in one place without touching the Page Object logic.
- Custom fixtures: create a Playwright fixtures file that extends the base
  test object to auto-instantiate Page Objects. Tests receive page objects
  as fixture parameters instead of manually creating them in beforeEach.
- Parallel execution: tests must run in parallel with isolated browser
  contexts (Playwright's default). Configure fullyParallel: true in the
  Playwright config.
- Readability: a new team member should understand the project by looking
  at the tree

Based on the 6 pages we are testing (Login, Dropdown, Dynamic Controls,
Checkboxes, JavaScript Alerts, File Upload), propose the folder structure.

Return the result in this format:

refactored/
  src/
    pages/           — Page Object classes (import locators, contain action methods)
      LoginPage.ts
      ...
    locators/        — CSS selector string constants (one file per page)
      login.locators.ts
      ...
    helpers/         — Shared utility functions (custom waits, file helpers, etc.)
      wait.helpers.ts
      ...
    constants/       — Test data and magic strings extracted as named constants
      login.constants.ts
      ...
    fixtures/        — Custom Playwright fixtures that provide Page Objects to tests
      index.ts
  tests/
    login.spec.ts    — Refactored test scripts using fixtures
    ...

For each folder, explain in one sentence:
1. What goes inside it
2. Why it exists as a separate folder
3. When to add a new file to it
```

---

## Phase 4: Generation — Create Locators, Page Objects, and Fixtures

> **Techniques applied:** Few-Shot Prompting + Role/Persona + Structured Output

```
You are a senior test automation engineer. Generate three layers of code
for the Playwright POM architecture in TypeScript.

IMPORTANT: The legacy/ folder is READ-ONLY. All generated code must be
placed inside the refactored/ directory using the folder structure
defined in Phase 3.

LAYER 1 — Locator files (refactored/src/locators/*.locators.ts):
- Export CSS selectors as string constants (not Locator objects)
- One file per page under test
- Use UPPER_SNAKE_CASE for constant names
- Page Objects will import these strings and pass them to page.locator()

LAYER 2 — Page Object classes (refactored/src/pages/*.ts):
- Each class receives a Page object in the constructor
- Import selector strings from ../locators/{page}.locators
- Define Locator properties initialized using the imported selector strings
- Use relative URLs (baseURL is set in playwright.config.ts)
- Methods should be async
- Include a goto() method for navigation
- Use Playwright's built-in waiting mechanisms instead of waitForTimeout

LAYER 3 — Fixtures file (refactored/src/fixtures/index.ts):
- Extend Playwright's base test using test.extend<T>()
- Define a fixture for each Page Object that auto-instantiates it
- Tests receive page objects as parameters instead of using beforeEach
- Each fixture creates a new browser context for isolation

Here is an example of the three layers:

<example>
  <locators>
    // File: refactored/src/locators/dropdown.locators.ts
    export const DROPDOWN_SELECT = '#dropdown';
    export const DROPDOWN_SELECTED_OPTION = '#dropdown option[selected]';
  </locators>

  <page-object>
    // File: refactored/src/pages/DropdownPage.ts
    import { type Page, type Locator } from '@playwright/test';
    import { DROPDOWN_SELECT, DROPDOWN_SELECTED_OPTION } from '../locators/dropdown.locators';

    export class DropdownPage {
      readonly page: Page;
      readonly dropdown: Locator;

      constructor(page: Page) {
        this.page = page;
        this.dropdown = page.locator(DROPDOWN_SELECT);
      }

      async goto(): Promise<void> {
        await this.page.goto('/dropdown');
      }

      async selectOption(value: string): Promise<void> {
        await this.dropdown.selectOption(value);
      }

      async getSelectedValue(): Promise<string> {
        return await this.dropdown.inputValue();
      }

      async getSelectedText(): Promise<string> {
        return await this.page.locator(DROPDOWN_SELECTED_OPTION).textContent() ?? '';
      }
    }
  </page-object>

  <fixtures>
    // File: refactored/src/fixtures/index.ts
    import { test as base } from '@playwright/test';
    import { DropdownPage } from '../pages/DropdownPage';

    export const test = base.extend<{ dropdownPage: DropdownPage }>({
      dropdownPage: async ({ page }, use) => {
        const dropdownPage = new DropdownPage(page);
        await dropdownPage.goto();
        await use(dropdownPage);
      },
    });
  </fixtures>
</example>

Now generate all three layers for these pages:

1. LoginPage — selectors: #username, #password, button[type="submit"], #flash, a[href="/logout"]
2. DropdownPage — selectors: #dropdown, #dropdown option[selected]
3. DynamicControlsPage — selectors: #checkbox-example input, #checkbox-example button, #input-example input, #input-example button, #message
4. CheckboxesPage — selectors: #checkboxes input[type="checkbox"]
5. JavaScriptAlertsPage — selectors: buttons with text "Click for JS Alert/Confirm/Prompt", #result
6. FileUploadPage — selectors: #file-upload, #file-submit, h3, #uploaded-files

Generate each file in its own code block with the file path as header.
```

---

## Phase 5: Generation — Create Refactored Test Scripts

> **Techniques applied:** Few-Shot Prompting + Step-by-Step Decomposition

```
Now refactor the legacy test scripts to use the custom fixtures and Page
Objects generated in Phase 4. Follow these rules.

IMPORTANT: The legacy/ folder is READ-ONLY. Place all refactored test
scripts inside refactored/tests/. Do NOT modify any file in legacy/.

Rules:
1. Import { test } from ../src/fixtures (NOT from @playwright/test)
2. Import { expect } from @playwright/test
3. Import constants from ../src/constants/{page}.constants
4. Use the custom fixture parameter to receive the Page Object
   (e.g., async ({ loginPage }) => { ... }) — NO manual beforeEach
5. The fixture already navigates to the page, so do NOT call goto()
6. Replace ALL hardcoded selectors with page object properties/methods
7. Replace duplicated action sequences with page object methods
8. Remove all waitForTimeout() calls — page objects handle waiting
9. Keep EVERY original assertion — behavior must be identical
10. Use test.describe() to group related tests
11. Keep the same test names (Verify ... when ...)
12. Tests run in parallel with isolated browser contexts (fullyParallel: true)

Here is an example of the expected transformation:

<example>
  <before>
    // File: legacy/dropdown.spec.ts (READ-ONLY, do not modify)
    test('Verify dropdown value is updated when selecting Option 1', async ({ page }) => {
      await page.goto('https://the-internet.herokuapp.com/dropdown');
      await page.selectOption('#dropdown', '1');
      await page.waitForTimeout(500);
      const value = await page.$eval('#dropdown', (el: HTMLSelectElement) => el.value);
      expect(value).toBe('1');
    });
  </before>

  <after>
    // File: refactored/tests/dropdown.spec.ts
    import { test } from '../src/fixtures';
    import { expect } from '@playwright/test';

    test.describe('Dropdown Page', () => {
      test('Verify dropdown value is updated when selecting Option 1', async ({ dropdownPage }) => {
        await dropdownPage.selectOption('1');
        const value = await dropdownPage.getSelectedValue();
        expect(value).toBe('1');
      });
    });
  </after>
</example>

Now refactor all 6 legacy test files using their corresponding fixtures.
For each file, provide the complete refactored code with its file path.

Legacy files to refactor (READ-ONLY reference):

[Paste the complete content of all legacy/*.spec.ts files here]
```

---

## Phase 6: Validation — Verify Behavioral Equivalence

> **Techniques applied:** Semi-Formal Reasoning + Structured Chain-of-Thought

```
You are a QA lead performing a code review. Verify that the refactored
test scripts are behaviorally equivalent to the legacy versions.

For EACH test case, reason through the following logical steps:

1. PREMISE: State what the legacy test does (actions + assertions)
2. TRACE: Map each legacy action to its Page Object method call
3. ASSERTION CHECK: Confirm the refactored test has the same expect() calls
4. CONCLUSION: State whether the test is EQUIVALENT or NOT EQUIVALENT

If any test is NOT EQUIVALENT, explain exactly what differs and provide
the corrected code.

Use this format for each test:

<verification test="[test name]">
  <premise>Legacy: navigates to /login, fills #username with 'tomsmith', ...</premise>
  <trace>
    Legacy: page.fill('#username', 'tomsmith') → Refactored: loginPage.login('tomsmith', ...)
    Legacy: expect(flashText).toContain(...) → Refactored: expect(await loginPage.getFlashMessage()).toContain(...)
  </trace>
  <assertion-check>
    ✅ URL assertion: present in both
    ✅ Flash message assertion: present in both
  </assertion-check>
  <conclusion>EQUIVALENT</conclusion>
</verification>

Legacy test scripts:
[Paste legacy code]

Refactored test scripts:
[Paste refactored code]
```

---

## Phase 7: Fix Failures (If Needed)

> **Techniques applied:** Structured Chain-of-Thought + Role/Persona

```
You are a senior Playwright debugging specialist.

The following refactored test failed. Diagnose the root cause step-by-step:

1. Read the error message and identify the failing assertion or action
2. Compare the failing line with the equivalent legacy test line
3. Check if the Page Object method correctly replicates the legacy behavior
4. Identify the root cause (selector mismatch, missing wait, wrong method, etc.)
5. Provide the corrected code for both the Page Object and the test if needed

Error output:
[Paste the Playwright error output here]

Refactored test that failed:
[Paste the failing test code]

Corresponding legacy test (working):
[Paste the equivalent legacy test]

Corresponding Page Object class:
[Paste the Page Object code]
```

---

## Phase 8: Documentation — Generate README

> **Techniques applied:** Role/Persona + Structured Output

```
You are a technical writer creating documentation for a QA automation
project. Generate a README.md for the ai-driven-refactor repository.

The project demonstrates how to use AI (Claude) to refactor legacy
spaghetti Playwright+TypeScript test scripts into the Page Object Model
(POM) design pattern.

Include these sections in order:

1. **Title and description** — What this project is and its purpose
2. **Prerequisites** — Node.js version, npm
3. **Setup** — How to clone, install dependencies, install browsers
4. **Project structure** — Show the full folder tree with one-line
   descriptions for each folder:
   - legacy/ (read-only spaghetti tests)
   - refactored/src/locators/ (CSS selector constants)
   - refactored/src/pages/ (Page Object classes)
   - refactored/src/constants/ (test data constants)
   - refactored/src/helpers/ (shared utilities)
   - refactored/src/fixtures/ (custom Playwright fixtures)
   - refactored/tests/ (refactored test specs)
   - test-data/ (sample files for upload tests)
5. **Running tests** — Commands for:
   - All tests (npm test)
   - Legacy only (npm run test:legacy)
   - Refactored only (npm run test:refactored)
   - Headed mode (npx playwright test --headed)
6. **Architecture decisions** — Brief explanation of:
   - Why locators are separated from pages
   - Why fixtures replace beforeEach
   - Why tests run in parallel with fullyParallel: true
7. **Prompts documentation** — Link to prompts.md and brief summary
   of the AI-driven refactoring process (7 phases)
8. **Tech stack** — Playwright, TypeScript, The Internet HerokuApp

Format rules:
- Use markdown headers, code blocks, and bullet points
- Keep it scannable — a developer should understand the project in
  under 2 minutes of reading
- Do not use emojis
```

---

## Summary: Technique-to-Phase Mapping

0. **Context Setting** — Context Priming + Role/Persona
   Prime the AI with full project scope before starting.

1. **Identification** — Role/Persona + SCoT
   Analyze code smells with expert reasoning.

2. **Extraction** — Structured Output + Decomposition
   Map selectors to JSON schema.

3. **Architecture** — Role/Persona + Structured Output
   Define scalable folder structure inside refactored/.

4. **Generation (Locators + POM + Fixtures)** — Few-Shot + Role + Structured Output
   Generate locator files, Page Object classes, and custom fixtures.

5. **Generation (Tests)** — Few-Shot + Decomposition
   Refactor tests using fixtures and before/after examples.

6. **Validation** — Semi-Formal Reasoning + SCoT
   Verify logical equivalence step-by-step.

7. **Fix Failures** — SCoT + Role/Persona
   Diagnose and fix with structured debugging.

8. **Documentation** — Role/Persona + Structured Output
   Generate project README with structure, setup, and architecture.
