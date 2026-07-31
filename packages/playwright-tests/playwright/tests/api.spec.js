"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("../fixtures/test");
test_1.test.describe('API Tests', () => {
    (0, test_1.test)('should fetch users successfully', async ({ apiContext }) => {
        const response = await apiContext.get('/users');
        (0, test_1.expect)(response.status()).toBe(200);
        const data = await response.json();
        (0, test_1.expect)(Array.isArray(data)).toBeTruthy();
    });
    (0, test_1.test)('should create a user', async ({ apiContext }) => {
        const response = await apiContext.post('/users', {
            data: {
                name: 'Test User',
                email: 'test@example.com',
            },
        });
        (0, test_1.expect)(response.status()).toBe(201);
        const user = await response.json();
        (0, test_1.expect)(user).toHaveProperty('id');
        (0, test_1.expect)(user.name).toBe('Test User');
    });
    (0, test_1.test)('should handle 404 for nonexistent user', async ({ apiContext }) => {
        const response = await apiContext.get('/users/99999');
        (0, test_1.expect)(response.status()).toBe(404);
    });
    (0, test_1.test)('should validate error response structure', async ({ apiContext }) => {
        const response = await apiContext.post('/users', {
            data: {
                name: '',
                email: 'invalid',
            },
        });
        (0, test_1.expect)(response.status()).toBeGreaterThanOrEqual(400);
        const error = await response.json();
        (0, test_1.expect)(error).toHaveProperty('message');
    });
});
