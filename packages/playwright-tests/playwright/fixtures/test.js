"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.expect = exports.test = void 0;
const test_1 = require("@playwright/test");
exports.test = test_1.test.extend({
    apiContext: async ({ playwright }, use) => {
        const context = await playwright.request.newContext({
            baseURL: process.env.API_BASE_URL || 'http://localhost:3000/api',
        });
        await use(context);
        await context.dispose();
    },
});
var test_2 = require("@playwright/test");
Object.defineProperty(exports, "expect", { enumerable: true, get: function () { return test_2.expect; } });
