import { test, expect } from '@playwright/test';

async function loginAsAdmin(page) {
  await page.goto('/');
  await page.locator('[data-test="nav-login"]').click();
  await page.locator('#floating_email').fill('enidservice@gmail.com');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.locator('#password').waitFor({ timeout: 8000 });
  await page.locator('#password').fill('enidservice@gmail.com');
  await page.getByRole('button', { name: 'Acceder' }).click();
  // Esperar que el token quede guardado en localStorage (efecto real del login)
  await page.waitForFunction(() => localStorage.getItem('token') !== null, { timeout: 10000 });
  await page.goto('/agregar-producto');
  // Esperar que el DOM esté listo antes de cualquier interacción
  await page.waitForLoadState('load');
}

test.describe('ManualSaleForm E2E', () => {
  test('venta manual con cliente existente via búsqueda', async ({ page }) => {
    // El globalSetup creó e2e-search@test.com sin órdenes → last_address: null
    // Así selectClient() NO activa showAddress y el submit no manda dirección incompleta
    await loginAsAdmin(page);

    const openBtn = page.locator('[data-test^="open-manual-sale-"]').first();
    await openBtn.waitFor({ timeout: 15000 });
    await openBtn.click();

    await page.locator('[data-test="ms-search"]').waitFor({ timeout: 8000 });
    await page.locator('[data-test="ms-search"]').fill('e2e-search@test.com');

    // Esperar dropdown con resultado real
    const dropdownItem = page.locator('ul li').filter({ hasText: 'e2e-search@test.com' }).first();
    await dropdownItem.waitFor({ timeout: 8000 });
    await dropdownItem.click();

    // Verificar autofill
    await expect(page.locator('[data-test="ms-email"]')).toHaveValue('e2e-search@test.com');

    await page.locator('[data-test="ms-submit"]').click();
    await expect(page.getByText('Venta registrada correctamente')).toBeVisible({ timeout: 10000 });
  });

  test('venta manual con cliente nuevo y dirección', async ({ page }) => {
    const uniqueEmail = `e2e-test-${Date.now()}@test.com`;

    await loginAsAdmin(page);

    const openBtn = page.locator('[data-test^="open-manual-sale-"]').first();
    await openBtn.waitFor({ timeout: 15000 });
    await openBtn.click();

    await page.locator('[data-test="ms-search"]').waitFor({ timeout: 8000 });

    // Llenar cliente manualmente (sin usar la búsqueda)
    await page.locator('[data-test="ms-email"]').fill(uniqueEmail);
    await page.locator('[data-test="ms-customer-name"]').fill('Cliente E2E Test');

    // Activar toggle de dirección
    await page.locator('[data-test="ms-address-toggle"]').check();
    await page.locator('[data-test="ms-address-section"]').waitFor({ timeout: 5000 });

    // Llenar campos de dirección usando data-test
    await page.locator('[data-test="ms-addr-street"]').fill('Calle Playwright');
    await page.locator('[data-test="ms-addr-number"]').fill('42');
    await page.locator('[data-test="ms-addr-interior"]').fill('1');
    await page.locator('[data-test="ms-addr-colony"]').fill('Colonia Test');
    await page.locator('[data-test="ms-addr-municipality"]').fill('Municipio Test');
    await page.locator('[data-test="ms-addr-city"]').fill('CDMX');
    // Esperar que carguen los estados antes de seleccionar
    await page.waitForFunction(
      () => document.querySelector('[data-test="ms-addr-state"]')?.options.length > 1,
      { timeout: 10000 }
    );
    await page.locator('[data-test="ms-addr-state"]').selectOption({ index: 1 });
    await page.locator('[data-test="ms-addr-postal"]').fill('06600');
    await page.locator('[data-test="ms-addr-phone"]').fill('5512345678');

    await page.locator('[data-test="ms-submit"]').click();
    await expect(page.getByText('Venta registrada correctamente')).toBeVisible({ timeout: 10000 });
  });
});
