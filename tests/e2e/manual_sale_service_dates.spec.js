import { test, expect } from '@playwright/test';

// Producto sembrado local (post_migrate): id 1, is_service=true, allows_scheduled_delivery=true.
const SERVICE_PRODUCT_ID = 1;

async function loginAsAdmin(page) {
  await page.goto('/');
  await page.locator('[data-test="nav-login"]').click();
  await page.locator('#floating_email').fill('enidservice@gmail.com');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.locator('#password').waitFor({ timeout: 8000 });
  await page.locator('#password').fill('enidservice@gmail.com');
  await page.getByRole('button', { name: 'Acceder' }).click();
  await page.waitForFunction(() => localStorage.getItem('token') !== null, { timeout: 10000 });
  await page.goto('/agregar-producto');
  await page.waitForLoadState('load');
}

test.describe('ManualSaleForm — servicio con fechas', () => {
  test('producto servicio muestra calendario y envía rango en el pasado', async ({ page }) => {
    await loginAsAdmin(page);

    const openBtn = page.locator(`[data-test="open-manual-sale-${SERVICE_PRODUCT_ID}"]`);
    await openBtn.waitFor({ timeout: 15000 });
    await openBtn.click();

    // data-test="ms-delivery-picker" lo introduce el Step 5 (contenedor del DeliveryDatePicker)
    const picker = page.locator('[data-test="ms-delivery-picker"]');
    await expect(picker).toBeVisible({ timeout: 8000 });

    // Decisión #1: fechas pasadas permitidas → mes anterior, primer calendario
    await picker.getByRole('button', { name: 'Anterior' }).click();
    const firstMonth = picker.locator('.rounded-2xl').first();
    await firstMonth.getByRole('button', { name: '10', exact: true }).click();
    await firstMonth.getByRole('button', { name: '12', exact: true }).click();

    const requestPromise = page.waitForRequest(
      (r) => r.url().includes('manual-sale') && r.method() === 'POST'
    );
    await page.locator('[data-test="ms-submit"]').click();
    const payload = (await requestPromise).postDataJSON();

    expect(payload.delivery_date).toMatch(/^\d{4}-\d{2}-10$/);
    expect(payload.delivery_date_end).toMatch(/^\d{4}-\d{2}-12$/);
    await expect(page.getByText('Venta registrada correctamente')).toBeVisible({ timeout: 10000 });
  });
});
