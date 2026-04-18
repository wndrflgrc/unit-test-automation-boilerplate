# Test Automation Boilerplate

Professional testing boilerplate with **Jest** for unit testing and **Playwright** for end-to-end testing.

## Project Structure

```
├── jest/                          # Unit tests
│   ├── setup.ts                  # Jest configuration and hooks
│   ├── utils/                    # Utility functions
│   │   └── async.ts             # Async helpers and retries
│   ├── helpers/                 # Test helpers
│   │   └── response.ts          # Mock response builders
│   └── services/                # Service implementations
│       ├── user.service.ts      # Example service
│       └── user.service.test.ts # Comprehensive test suite
│
├── playwright/                    # E2E tests
│   ├── fixtures/                # Custom test fixtures
│   │   └── test.ts             # Extended test with API context
│   ├── pages/                   # Page Object Model
│   │   ├── base.page.ts        # Base page class
│   │   └── login.page.ts       # Example page object
│   └── tests/                   # Test specifications
│       ├── login.spec.ts       # UI test example
│       └── api.spec.ts         # API test example
│
├── jest.config.json             # Jest configuration
├── playwright.config.ts         # Playwright configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## Setup

### Installation

```bash
npm install
```

### TypeScript Compilation

```bash
npm run type-check
```

## Running Tests

### Jest (Unit Tests)

```bash
npm test                # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # With coverage report
npm run test:debug    # Debug mode
```

### Playwright (E2E Tests)

```bash
npm run e2e           # Run all tests
npm run e2e:debug     # Debug mode
npm run e2e:ui        # UI mode
npm run e2e:report    # View report
```

## Key Features

### Jest

- **TypeScript support** with ts-jest
- **Path aliases** (`@/`) for cleaner imports
- **Coverage thresholds** (70% minimum)
- **Test utilities** for async operations and mocking
- **Comprehensive examples** with real service testing

### Playwright

- **Page Object Model** for maintainable tests
- **Custom fixtures** with API context
- **Cross-browser testing** (Chrome, Firefox, Safari)
- **HTML reports** with screenshots on failure
- **Automatic retries** in CI environment
- **Debug and UI modes** for development

## Configuration

### Environment Variables

Set `API_BASE_URL` for API testing:

```bash
export API_BASE_URL=http://localhost:3000/api
```

### Coverage Thresholds

Adjust in `jest.config.json`:

```json
"coverageThreshold": {
  "global": {
    "branches": 70,
    "functions": 70,
    "lines": 70,
    "statements": 70
  }
}
```

## Best Practices

1. **Page Objects** - Encapsulate page interactions
2. **Fixtures** - Reuse common test setup
3. **Test Isolation** - Each test is independent
4. **Descriptive Names** - Clear test intent
5. **Error Handling** - Validate both success and failure paths
6. **Type Safety** - Leverage TypeScript for reliability

## CI/CD Integration

Tests automatically adjust for CI environments:

- Retry failed tests (2 retries in CI)
- Single worker mode in CI
- Reuse server if not in CI

See `playwright.config.ts` and `jest.config.json` for details.
