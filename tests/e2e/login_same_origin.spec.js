import { test, expect } from '@playwright/test';

// Step 6 (plan urls-dinamicas): el frontend habla solo con el origen de la página.
// Sin mocks: login real contra nginx :80 -> service-oauth real.
// Credenciales: usuario admin de desarrollo local (CLAUDE.md del repo enid).

test('login: toda petición de API sale al mismo origen que la página', async ({ page, baseURL }) => {
  const apiRequests = [];
  page.on('request', (req) => {
    const path = new URL(req.url()).pathname;
    if (path.startsWith('/oauth/') || path.startsWith('/enid/')) {
      apiRequests.push(req.url());
    }
  });

  await page.goto('/');
  await page.locator('[data-test="nav-login"]').click();
  await page.locator('#floating_email').fill('enidservice@gmail.com');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.locator('#password').waitFor({ timeout: 8000 });
  await page.locator('#password').fill('enidservice@gmail.com');
  await page.getByRole('button', { name: 'Acceder' }).click();

  // Efecto real: token persistido por el login
  await page.waitForFunction(() => localStorage.getItem('token') !== null, { timeout: 10000 });

  expect(apiRequests.length).toBeGreaterThan(0);
  const origin = new URL(baseURL).origin;
  for (const url of apiRequests) {
    expect(new URL(url).origin).toBe(origin);
  }
});
