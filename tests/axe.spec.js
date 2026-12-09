// Recoleccion de datos de accesibilidad con axe-core (no es una prueba de aprobado/fallido)
const { test } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const fs = require('fs');

const BASE = process.env.SITE_URL || 'http://18.219.106.38/76349017_multisitio2/';
const OUT = process.env.OUT_DIR || 'evidencias/antes';

test('AXE-01 analisis de accesibilidad de la pagina de inicio', async ({ page }) => {
  await page.goto(BASE);
  await page.waitForLoadState('networkidle');
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(OUT + '/axe-resultados.json', JSON.stringify(r.violations, null, 2));
  const porImpacto = {};
  r.violations.forEach((v) => { porImpacto[v.impact] = (porImpacto[v.impact] || 0) + 1; });
  console.log('Violaciones por impacto:', JSON.stringify(porImpacto));
  console.log('Total de reglas incumplidas:', r.violations.length);
});