export type TestFixtures = {
  apiContext: any;
};
export declare const test: import('@playwright/test').TestType<
  import('@playwright/test').PlaywrightTestArgs &
    import('@playwright/test').PlaywrightTestOptions &
    TestFixtures,
  import('@playwright/test').PlaywrightWorkerArgs &
    import('@playwright/test').PlaywrightWorkerOptions
>;
export { expect } from '@playwright/test';
