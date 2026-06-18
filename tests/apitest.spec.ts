import { test, expect } from '@playwright/test';

const CSRF_URL = 'http://34.229.42.117:3000/api/auth/csrf';

test('GET /api/auth/csrf returns a csrf token', async ({ request }) => {
  const response = await request.get(CSRF_URL);

  // Status should be 200 OK
  expect(response.ok()).toBe(true);
  expect(response.status()).toBe(200);

  // Response should be JSON
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();
  console.log('CSRF response:', body);

  // NextAuth-style csrf endpoints return { csrfToken: "..." }
  expect(body).toHaveProperty('csrfToken');
  expect(typeof body.csrfToken).toBe('string');
  expect(body.csrfToken.length).toBeGreaterThan(0);
});
