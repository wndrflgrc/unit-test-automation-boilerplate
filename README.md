# Test Automation Monorepo Boilerplate

Monorepo setup with fully separated testing stacks:

- **Jest workspace** for unit tests
- **Playwright workspace** for e2e/API tests
- **BDD workspace** for behavior-driven scenarios with Cucumber

This separation gives each test type its own package boundary, dependencies, scripts, and TypeScript config.

## Monorepo Structure

```
.
├── package.json                       # Root workspace scripts + workspaces
├── tsconfig.base.json                 # Shared TypeScript defaults
├── tsconfig.json                      # TS project references
├── packages/
│   ├── jest-tests/
│   │   ├── package.json               # Jest-only dependencies + scripts
│   │   ├── tsconfig.json
│   │   ├── jest.config.json
│   │   └── jest/
│   │       ├── setup.ts
│   │       ├── helpers/
│   │       │   └── response.ts
│   │       ├── services/
│   │       │   ├── user.service.ts
│   │       │   └── user.service.test.ts
│   │       └── utils/
│   │           ├── async.ts
│   │           ├── async.test.ts      # Added: async utility unit tests
│   │           ├── validation.ts
│   │           └── validation.test.ts
│   └── playwright-tests/
│       ├── package.json               # Playwright-only dependencies + scripts
│       ├── tsconfig.json
│       ├── playwright.config.ts
│       └── playwright/
│           ├── fixtures/
│           │   └── test.ts
│           ├── pages/
│           │   ├── base.page.ts
│           │   └── login.page.ts
│           └── tests/
│               ├── api.spec.ts
│               ├── e2e.spec.ts
│               └── login.spec.ts
│   └── bdd-tests/
│       ├── package.json               # Cucumber-only dependencies + scripts
│       ├── tsconfig.json
│       ├── cucumber.js
│       └── bdd/
│           ├── features/
│           │   └── calculator.feature
│           └── steps/
│               └── calculator.steps.ts
└── README.md
```

## Install

Install all workspace dependencies from root:

```bash
npm install
```

Install Playwright browsers:

```bash
npm exec --workspace @boilerplate/playwright-tests playwright install
```

## Root Commands

Run from repository root:

```bash
npm test
npm run test:watch
npm run test:coverage
npm run test:debug

npm run e2e
npm run e2e:debug
npm run e2e:ui
npm run e2e:report

npm run bdd
npm run bdd:watch

npm run type-check
```

## Workspace-Scoped Commands

Run commands directly per workspace:

```bash
# Jest workspace
npm run test --workspace @boilerplate/jest-tests

# Playwright workspace
npm run e2e --workspace @boilerplate/playwright-tests

# BDD workspace
npm run bdd --workspace @boilerplate/bdd-tests
```

## Unit Testing Coverage Included

Jest workspace currently covers:

- `user.service.test.ts` for CRUD-style service behavior
- `validation.test.ts` for validation engine/rules
- `async.test.ts` for async helpers (`delay`, `createMockData`, `asyncRetry`)

BDD workspace includes:

- `calculator.feature` as a sample Gherkin scenario
- `calculator.steps.ts` as a TypeScript step-definition example

## Environment Notes

For API tests, set:

```bash
export API_BASE_URL=http://localhost:3000/api
```

For UI/e2e tests, ensure your app is already running at:

```bash
http://localhost:3000
```

## Why This Is Cleaner

- Clear ownership of dependencies per test stack
- Safer upgrades (Jest and Playwright can evolve independently)
- Better CI targeting (`workspace`-scoped jobs)
- Reduced config coupling between unit and e2e layers
