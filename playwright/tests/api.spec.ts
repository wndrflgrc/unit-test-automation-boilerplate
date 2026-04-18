import { test, expect } from '../fixtures/test';

test.describe('API Tests', () => {
  test('should fetch users successfully', async ({ apiContext }) => {
    const response = await apiContext.get('/users');
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
  });

  test('should create a user', async ({ apiContext }) => {
    const response = await apiContext.post('/users', {
      data: {
        name: 'Test User',
        email: 'test@example.com',
      },
    });

    expect(response.status()).toBe(201);
    const user = await response.json();
    expect(user).toHaveProperty('id');
    expect(user.name).toBe('Test User');
  });

  test('should handle 404 for nonexistent user', async ({ apiContext }) => {
    const response = await apiContext.get('/users/99999');
    expect(response.status()).toBe(404);
  });

  test('should validate error response structure', async ({ apiContext }) => {
    const response = await apiContext.post('/users', {
      data: {
        name: '',
        email: 'invalid',
      },
    });

    expect(response.status()).toBeGreaterThanOrEqual(400);
    const error = await response.json();
    expect(error).toHaveProperty('message');
  });
});
