import { test as base } from '@playwright/test';

export type TestFixtures = {
  apiContext: any;
};

export const test = base.extend<TestFixtures>({
  apiContext: async ({ playwright }: any, use: (arg: any) => Promise<void>) => {
    const context = await playwright.request.newContext({
      baseURL: process.env.API_BASE_URL || 'http://localhost:3000/api',
    });
    await use(context);
    await context.dispose();
  },
});

export { expect } from '@playwright/test';
