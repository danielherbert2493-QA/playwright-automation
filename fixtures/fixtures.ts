import { test as base, createBdd } from 'playwright-bdd';

// Fixtures: objects that Playwright creates for every scenario and hands to your steps.
// Later, your page objects get registered here, e.g.
//   loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
// and then any step can ask for them: async ({ loginPage }) => { ... }
export const test = base.extend({});

// Import Given / When / Then from this file in every step definition file.
export const { Given, When, Then } = createBdd(test);
