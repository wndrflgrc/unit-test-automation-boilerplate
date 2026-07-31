"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.asyncRetry = exports.createMockData = exports.delay = void 0;
const delay = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};
exports.delay = delay;
const createMockData = (overrides) => {
    return {
        ...overrides,
    };
};
exports.createMockData = createMockData;
const asyncRetry = async (fn, maxAttempts = 3, delayMs = 100) => {
    let lastError;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await fn();
        }
        catch (error) {
            lastError = error;
            if (attempt < maxAttempts) {
                await (0, exports.delay)(delayMs * attempt);
            }
        }
    }
    throw lastError;
};
exports.asyncRetry = asyncRetry;
