# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sitio.spec.js >> Sitio One Page IESTP Jorge Basadre >> E2E-09 no quedan textos de relleno en la pagina
- Location: tests\sitio.spec.js:44:3

# Error details

```
Error: expect(received).not.toMatch(expected)

Expected pattern: not /Escribe aquí|Fecha de la noticia|tuinstituto|\(054\) 000 000|\[puedes añadir|\[Nombre/
Received string:      "Saltar al contenido
IESTP Jorge Basadre
Inicio
Programas de estudio
Nosotros
Contacto
Ubicación
Noticias
Formamos profesionales técnicos para Islay y el sur del Perú

Conoce nuestros programas de estudio y da el primer paso hacia tu carrera.

Ver programas de estudio
Escríbenos
Programas de estudio

Carreras técnicas pensadas para el mercado laboral de la región.

Administración de Plataformas y Servicios Web

Aprende a instalar, administrar y mantener sitios web, servidores y servicios en línea.

Conocer el programa
Contabilidad

Formación en registro contable, tributación y gestión financiera para empresas y negocios.

Conocer el programa
Electrónica Industrial

Mantenimiento, automatización y control de equipos electrónicos e instalaciones industriales.

Conocer el programa
Enfermería Técnica

Formación en cuidados básicos de salud, primeros auxilios y atención al paciente en centros de salud.

Conocer el programa
Mecatrónica

Integra mecánica, electrónica y control para operar, mantener y automatizar maquinaria y procesos.

Conocer el programa
Nosotros

El Instituto de Educación Superior Tecnológico Público Jorge Basadre es el alma máter de la educación superior en la provincia de Islay.

Combinamos práctica, tecnología y trabajo con la comunidad para que cada estudiante salga preparado para trabajar.

43
años de historia
5
programas de estudio
Misión

Formar profesionales técnicos competentes, con valores y compromiso social, mediante una educación práctica y actualizada que responda a las necesidades productivas de la región.

Visión

Ser una institución reconocida por la calidad de su formación técnica, su innovación y su aporte al desarrollo de la provincia de Islay y del sur del Perú.

Contacto

Escríbenos y te responderemos lo antes posible.

Teléfono
(054) 000 000
Correo
correo@tuinstituto.edu.pe
Horario de atención
Lunes a viernes, 8:00 a. m. a 5:00 p. m.
Escribir por WhatsApp
Nombre
Tu correo
Mensaje
 Enviar mensaje

Ubicación

Visítanos en nuestra sede.

Dirección: escribe aquí la dirección exacta, Mollendo, Islay, Arequipa.

Noticias

Lo último que pasa en el instituto.

Diciembre de 2026
Celebramos el 43 aniversario institucional

Cada aniversario es una oportunidad para mirar el camino recorrido y reafirmar el compromiso con las nuevas generaciones de profesionales. Toda la familia basadrina celebra con orgullo un año más de vida institucional.

Leer más
Diciembre de 2026
Reinado de la institución

Estudiantes, docentes y personal administrativo disfrutaron del certamen de Miss y Mister Basadrino 2026, una de las jornadas más esperadas del calendario festivo.

Leer más
Diciembre de 2026
Futuro licenciamiento de la institución

El instituto trabaja de manera planificada para alcanzar el licenciamiento institucional y cumplir las Condiciones Básicas de Calidad del Ministerio de Educación.

Leer más
© 2026 IESTP Jorge Basadre. Todos los derechos reservados."
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e6]:
    - link "Saltar al contenido" [ref=e7] [cursor=pointer]:
      - /url: "#contenido"
    - navigation "Menú principal" [ref=e8]:
      - generic [ref=e9]:
        - link "IESTP Jorge Basadre" [ref=e10] [cursor=pointer]:
          - /url: "#inicio"
        - list [ref=e11]:
          - listitem [ref=e12]:
            - link "Inicio" [ref=e13] [cursor=pointer]:
              - /url: "#inicio"
          - listitem [ref=e14]:
            - link "Programas de estudio" [ref=e15] [cursor=pointer]:
              - /url: "#programas"
          - listitem [ref=e16]:
            - link "Nosotros" [ref=e17] [cursor=pointer]:
              - /url: "#nosotros"
          - listitem [ref=e18]:
            - link "Contacto" [ref=e19] [cursor=pointer]:
              - /url: "#contacto"
          - listitem [ref=e20]:
            - link "Ubicación" [ref=e21] [cursor=pointer]:
              - /url: "#ubicacion"
          - listitem [ref=e22]:
            - link "Noticias" [ref=e23] [cursor=pointer]:
              - /url: "#noticias"
    - main [ref=e24]:
      - region "Inicio" [ref=e25]:
        - img "Afiche del 43 aniversario del IESTP Jorge Basadre" [ref=e26]
        - generic [ref=e28]:
          - heading "Formamos profesionales técnicos para Islay y el sur del Perú" [level=1] [ref=e29]
          - generic [ref=e30]:
            - paragraph [ref=e31]: Conoce nuestros programas de estudio y da el primer paso hacia tu carrera.
            - generic [ref=e32]:
              - link "Ver programas de estudio" [ref=e33] [cursor=pointer]:
                - /url: "#programas"
              - link "Escríbenos" [ref=e34] [cursor=pointer]:
                - /url: "#contacto"
      - generic [ref=e36]:
        - heading "Programas de estudio" [level=2] [ref=e37]
        - paragraph [ref=e38]: Carreras técnicas pensadas para el mercado laboral de la región.
        - article [ref=e39]:
          - generic [ref=e41]:
            - heading "Administración de Plataformas y Servicios Web" [level=3] [ref=e42]
            - paragraph [ref=e43]: Aprende a instalar, administrar y mantener sitios web, servidores y servicios en línea.
            - button "Conocer el programa Administración de Plataformas y Servicios Web" [ref=e44] [cursor=pointer]: Conocer el programa
        - article [ref=e45]:
          - generic [ref=e47]:
            - heading "Contabilidad" [level=3] [ref=e48]
            - paragraph [ref=e49]: Formación en registro contable, tributación y gestión financiera para empresas y negocios.
            - button "Conocer el programa Contabilidad" [ref=e50] [cursor=pointer]: Conocer el programa
        - article [ref=e51]:
          - generic [ref=e53]:
            - heading "Electrónica Industrial" [level=3] [ref=e54]
            - paragraph [ref=e55]: Mantenimiento, automatización y control de equipos electrónicos e instalaciones industriales.
            - button "Conocer el programa Electrónica Industrial" [ref=e56] [cursor=pointer]: Conocer el programa
        - article [ref=e57]:
          - generic [ref=e59]:
            - heading "Enfermería Técnica" [level=3] [ref=e60]
            - paragraph [ref=e61]: Formación en cuidados básicos de salud, primeros auxilios y atención al paciente en centros de salud.
            - button "Conocer el programa Enfermería Técnica" [ref=e62] [cursor=pointer]: Conocer el programa
        - article [ref=e63]:
          - generic [ref=e65]:
            - heading "Mecatrónica" [level=3] [ref=e66]
            - paragraph [ref=e67]: Integra mecánica, electrónica y control para operar, mantener y automatizar maquinaria y procesos.
            - button "Conocer el programa Mecatrónica" [ref=e68] [cursor=pointer]: Conocer el programa
      - generic [ref=e70]:
        - generic [ref=e71]:
          - generic [ref=e72]:
            - heading "Nosotros" [level=2] [ref=e73]
            - paragraph [ref=e74]: El Instituto de Educación Superior Tecnológico Público Jorge Basadre es el alma máter de la educación superior en la provincia de Islay.
            - paragraph [ref=e75]: Combinamos práctica, tecnología y trabajo con la comunidad para que cada estudiante salga preparado para trabajar.
            - generic [ref=e76]:
              - generic [ref=e77]:
                - strong [ref=e78]: "43"
                - text: años de historia
              - generic [ref=e79]:
                - strong [ref=e80]: "5"
                - text: programas de estudio
          - img "Instituto Jorge Basadre" [ref=e81]
        - generic [ref=e82]:
          - generic [ref=e83]:
            - heading "Misión" [level=3] [ref=e84]
            - paragraph [ref=e85]: Formar profesionales técnicos competentes, con valores y compromiso social, mediante una educación práctica y actualizada que responda a las necesidades productivas de la región.
          - generic [ref=e86]:
            - heading "Visión" [level=3] [ref=e87]
            - paragraph [ref=e88]: Ser una institución reconocida por la calidad de su formación técnica, su innovación y su aporte al desarrollo de la provincia de Islay y del sur del Perú.
      - generic [ref=e91]:
        - generic [ref=e92]:
          - heading "Contacto" [level=2] [ref=e93]
          - paragraph [ref=e94]: Escríbenos y te responderemos lo antes posible.
          - list [ref=e95]:
            - listitem [ref=e96]:
              - generic [ref=e97]: Teléfono
              - text: (054) 000 000
            - listitem [ref=e98]:
              - generic [ref=e99]: Correo
              - text: correo@tuinstituto.edu.pe
            - listitem [ref=e100]:
              - generic [ref=e101]: Horario de atención
              - text: Lunes a viernes, 8:00 a. m. a 5:00 p. m.
          - link "Escribir por WhatsApp" [ref=e102] [cursor=pointer]:
            - /url: https://wa.me/51000000000
        - generic [ref=e103]:
          - generic [ref=e104]: Nombre
          - textbox "Nombre" [ref=e105]
          - generic [ref=e106]: Tu correo
          - textbox "Tu correo" [ref=e107]
          - generic [ref=e108]: Mensaje
          - textbox "Mensaje" [ref=e109]
          - button "Enviar mensaje" [ref=e110] [cursor=pointer]
          - status
      - generic [ref=e112]:
        - heading "Ubicación" [level=2] [ref=e113]
        - paragraph [ref=e114]: Visítanos en nuestra sede.
        - iframe [ref=e115]
        - paragraph [ref=e116]: "Dirección: escribe aquí la dirección exacta, Mollendo, Islay, Arequipa."
      - generic [ref=e118]:
        - heading "Noticias" [level=2] [ref=e119]
        - paragraph [ref=e120]: Lo último que pasa en el instituto.
        - generic [ref=e121]:
          - article [ref=e122]:
            - time [ref=e124]: Diciembre de 2026
            - heading "Celebramos el 43 aniversario institucional" [level=3] [ref=e125]
            - paragraph [ref=e126]: Cada aniversario es una oportunidad para mirar el camino recorrido y reafirmar el compromiso con las nuevas generaciones de profesionales. Toda la familia basadrina celebra con orgullo un año más de vida institucional.
            - button "Leer la noticia Celebramos el 43 aniversario institucional" [ref=e127] [cursor=pointer]: Leer más
          - article [ref=e128]:
            - time [ref=e130]: Diciembre de 2026
            - heading "Reinado de la institución" [level=3] [ref=e131]
            - paragraph [ref=e132]: Estudiantes, docentes y personal administrativo disfrutaron del certamen de Miss y Mister Basadrino 2026, una de las jornadas más esperadas del calendario festivo.
            - button "Leer la noticia Reinado de la institución" [ref=e133] [cursor=pointer]: Leer más
          - article [ref=e134]:
            - time [ref=e136]: Diciembre de 2026
            - heading "Futuro licenciamiento de la institución" [level=3] [ref=e137]
            - paragraph [ref=e138]: El instituto trabaja de manera planificada para alcanzar el licenciamiento institucional y cumplir las Condiciones Básicas de Calidad del Ministerio de Educación.
            - button "Leer la noticia Futuro licenciamiento de la institución" [ref=e139] [cursor=pointer]: Leer más
    - contentinfo [ref=e140]: © 2026 IESTP Jorge Basadre. Todos los derechos reservados.
  - generic [ref=e141]: desktop
```

# Test source

```ts
  1  | // Pruebas E2E del sitio One Page - IESTP Jorge Basadre
  2  | // Ejecutar: npx playwright test
  3  | const { test, expect } = require('@playwright/test');
  4  | 
  5  | const BASE = process.env.SITE_URL || 'http://18.219.106.38/76349017_multisitio2/';
  6  | 
  7  | test.describe('Sitio One Page IESTP Jorge Basadre', () => {
  8  | 
  9  |   test('E2E-01 la pagina carga con titulo y un unico H1', async ({ page }) => {
  10 |     const resp = await page.goto(BASE);
  11 |     expect(resp.status()).toBe(200);
  12 |     await expect(page).toHaveTitle(/.+/);
  13 |     await expect(page.locator('h1')).toHaveCount(1);
  14 |   });
  15 | 
  16 |   const secciones = [
  17 |     ['Programas de estudio', 'programas'],
  18 |     ['Nosotros', 'nosotros'],
  19 |     ['Contacto', 'contacto'],
  20 |     ['Ubicación', 'ubicacion'],
  21 |     ['Noticias', 'noticias'],
  22 |   ];
  23 |   secciones.forEach(([texto, id], i) => {
  24 |     test('E2E-0' + (i + 2) + ' el menu lleva a la seccion ' + id, async ({ page }) => {
  25 |       await page.goto(BASE);
  26 |       await page.locator('.menu ul').getByRole('link', { name: texto, exact: true }).click();
  27 |       await expect(page.locator('#' + id)).toBeInViewport();
  28 |     });
  29 |   });
  30 | 
  31 |   test('E2E-07 se muestran los cinco programas de estudio', async ({ page }) => {
  32 |     await page.goto(BASE);
  33 |     await expect(page.locator('article.prog')).toHaveCount(5);
  34 |   });
  35 | 
  36 |   test('E2E-08 el formulario de contacto se puede completar', async ({ page }) => {
  37 |     await page.goto(BASE);
  38 |     await page.fill('#op-nombre', 'Prueba E2E');
  39 |     await page.fill('#op-correo', 'prueba@correo.com');
  40 |     await page.fill('#op-mensaje', 'Mensaje de prueba automatizada');
  41 |     await expect(page.locator('#op-form button[type=submit]')).toBeEnabled();
  42 |   });
  43 | 
  44 |   test('E2E-09 no quedan textos de relleno en la pagina', async ({ page }) => {
  45 |     await page.goto(BASE);
  46 |     const texto = await page.locator('body').innerText();
> 47 |     expect(texto).not.toMatch(/Escribe aquí|Fecha de la noticia|tuinstituto|\(054\) 000 000|\[puedes añadir|\[Nombre/);
     |                       ^ Error: expect(received).not.toMatch(expected)
  48 |   });
  49 | 
  50 |   test('E2E-10 el menu movil se abre y permite navegar', async ({ browser }) => {
  51 |     const ctx = await browser.newContext({ viewport: { width: 400, height: 800 } });
  52 |     const page = await ctx.newPage();
  53 |     await page.goto(BASE);
  54 |     await page.locator('label[for="op-menu-toggle"]').click();
  55 |     await page.locator('.menu ul').getByRole('link', { name: 'Contacto', exact: true }).click();
  56 |     await expect(page.locator('#contacto')).toBeInViewport();
  57 |     await ctx.close();
  58 |   });
  59 | 
  60 |   test('E2E-11 acceso al panel de administracion (login)', async ({ page }) => {
  61 |     test.skip(!process.env.WP_USER || !process.env.WP_PASS, 'Definir WP_USER y WP_PASS como variables de entorno');
  62 |     await page.goto(BASE + 'wp-login.php');
  63 |     await page.fill('#user_login', process.env.WP_USER);
  64 |     await page.fill('#user_pass', process.env.WP_PASS);
  65 |     await page.click('#wp-submit');
  66 |     await expect(page.locator('#wpadminbar')).toBeVisible();
  67 |   });
  68 | });
```