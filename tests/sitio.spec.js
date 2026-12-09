// Pruebas E2E del sitio One Page - IESTP Jorge Basadre
// Ejecutar: npx playwright test
const { test, expect } = require('@playwright/test');

const BASE = process.env.SITE_URL || 'http://18.219.106.38/76349017_multisitio2/';

test.describe('Sitio One Page IESTP Jorge Basadre', () => {

  test('E2E-01 la pagina carga con titulo y un unico H1', async ({ page }) => {
    const resp = await page.goto(BASE);
    expect(resp.status()).toBe(200);
    await expect(page).toHaveTitle(/.+/);
    await expect(page.locator('h1')).toHaveCount(1);
  });

  const secciones = [
    ['Programas de estudio', 'programas'],
    ['Nosotros', 'nosotros'],
    ['Contacto', 'contacto'],
    ['Ubicación', 'ubicacion'],
    ['Noticias', 'noticias'],
  ];
  secciones.forEach(([texto, id], i) => {
    test('E2E-0' + (i + 2) + ' el menu lleva a la seccion ' + id, async ({ page }) => {
      await page.goto(BASE);
      await page.locator('.menu ul').getByRole('link', { name: texto, exact: true }).click();
      await expect(page.locator('#' + id)).toBeInViewport();
    });
  });

  test('E2E-07 se muestran los cinco programas de estudio', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('article.prog')).toHaveCount(5);
  });

  test('E2E-08 el formulario de contacto se puede completar', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#op-nombre', 'Prueba E2E');
    await page.fill('#op-correo', 'prueba@correo.com');
    await page.fill('#op-mensaje', 'Mensaje de prueba automatizada');
    await expect(page.locator('#op-form button[type=submit]')).toBeEnabled();
  });

  test('E2E-09 no quedan textos de relleno en la pagina', async ({ page }) => {
    await page.goto(BASE);
    const texto = await page.locator('body').innerText();
    expect(texto).not.toMatch(/Escribe aquí|Fecha de la noticia|tuinstituto|\(054\) 000 000|\[puedes añadir|\[Nombre/);
  });

  test('E2E-10 el menu movil se abre y permite navegar', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 400, height: 800 } });
    const page = await ctx.newPage();
    await page.goto(BASE);
    await page.locator('label[for="op-menu-toggle"]').click();
    await page.locator('.menu ul').getByRole('link', { name: 'Contacto', exact: true }).click();
    await expect(page.locator('#contacto')).toBeInViewport();
    await ctx.close();
  });

  test('E2E-11 acceso al panel de administracion (login)', async ({ page }) => {
    test.skip(!process.env.WP_USER || !process.env.WP_PASS, 'Definir WP_USER y WP_PASS como variables de entorno');
    await page.goto(BASE + 'wp-login.php');
    await page.fill('#user_login', process.env.WP_USER);
    await page.fill('#user_pass', process.env.WP_PASS);
    await page.click('#wp-submit');
    await expect(page.locator('#wpadminbar')).toBeVisible();
  });
});