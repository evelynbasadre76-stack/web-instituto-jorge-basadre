# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sitio.spec.js >> Sitio One Page IESTP Jorge Basadre >> E2E-10 el menu movil se abre y permite navegar
- Location: tests\sitio.spec.js:50:3

# Error details

```
Test timeout of 30000ms exceeded.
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
        - button "Abrir menú" [ref=e11] [cursor=pointer]: ☰
    - main [ref=e12]:
      - region "Inicio" [ref=e13]:
        - img "Afiche del 43 aniversario del IESTP Jorge Basadre" [ref=e14]
        - generic [ref=e16]:
          - heading "Formamos profesionales técnicos para Islay y el sur del Perú" [level=1] [ref=e17]
          - generic [ref=e18]:
            - paragraph [ref=e19]: Conoce nuestros programas de estudio y da el primer paso hacia tu carrera.
            - generic [ref=e20]:
              - link "Ver programas de estudio" [ref=e21] [cursor=pointer]:
                - /url: "#programas"
              - link "Escríbenos" [ref=e22] [cursor=pointer]:
                - /url: "#contacto"
      - generic [ref=e24]:
        - heading "Programas de estudio" [level=2] [ref=e25]
        - paragraph [ref=e26]: Carreras técnicas pensadas para el mercado laboral de la región.
        - article [ref=e27]:
          - generic [ref=e29]:
            - heading "Administración de Plataformas y Servicios Web" [level=3] [ref=e30]
            - paragraph [ref=e31]: Aprende a instalar, administrar y mantener sitios web, servidores y servicios en línea.
            - button "Conocer el programa Administración de Plataformas y Servicios Web" [ref=e32] [cursor=pointer]: Conocer el programa
        - article [ref=e33]:
          - generic [ref=e35]:
            - heading "Contabilidad" [level=3] [ref=e36]
            - paragraph [ref=e37]: Formación en registro contable, tributación y gestión financiera para empresas y negocios.
            - button "Conocer el programa Contabilidad" [ref=e38] [cursor=pointer]: Conocer el programa
        - article [ref=e39]:
          - generic [ref=e41]:
            - heading "Electrónica Industrial" [level=3] [ref=e42]
            - paragraph [ref=e43]: Mantenimiento, automatización y control de equipos electrónicos e instalaciones industriales.
            - button "Conocer el programa Electrónica Industrial" [ref=e44] [cursor=pointer]: Conocer el programa
        - article [ref=e45]:
          - generic [ref=e47]:
            - heading "Enfermería Técnica" [level=3] [ref=e48]
            - paragraph [ref=e49]: Formación en cuidados básicos de salud, primeros auxilios y atención al paciente en centros de salud.
            - button "Conocer el programa Enfermería Técnica" [ref=e50] [cursor=pointer]: Conocer el programa
        - article [ref=e51]:
          - generic [ref=e53]:
            - heading "Mecatrónica" [level=3] [ref=e54]
            - paragraph [ref=e55]: Integra mecánica, electrónica y control para operar, mantener y automatizar maquinaria y procesos.
            - button "Conocer el programa Mecatrónica" [ref=e56] [cursor=pointer]: Conocer el programa
      - generic [ref=e58]:
        - generic [ref=e59]:
          - generic [ref=e60]:
            - heading "Nosotros" [level=2] [ref=e61]
            - paragraph [ref=e62]: El Instituto de Educación Superior Tecnológico Público Jorge Basadre es el alma máter de la educación superior en la provincia de Islay.
            - paragraph [ref=e63]: Combinamos práctica, tecnología y trabajo con la comunidad para que cada estudiante salga preparado para trabajar.
            - generic [ref=e64]:
              - generic [ref=e65]:
                - strong [ref=e66]: "43"
                - text: años de historia
              - generic [ref=e67]:
                - strong [ref=e68]: "5"
                - text: programas de estudio
          - img "Instituto Jorge Basadre" [ref=e69]
        - generic [ref=e70]:
          - generic [ref=e71]:
            - heading "Misión" [level=3] [ref=e72]
            - paragraph [ref=e73]: Formar profesionales técnicos competentes, con valores y compromiso social, mediante una educación práctica y actualizada que responda a las necesidades productivas de la región.
          - generic [ref=e74]:
            - heading "Visión" [level=3] [ref=e75]
            - paragraph [ref=e76]: Ser una institución reconocida por la calidad de su formación técnica, su innovación y su aporte al desarrollo de la provincia de Islay y del sur del Perú.
      - generic [ref=e79]:
        - generic [ref=e80]:
          - heading "Contacto" [level=2] [ref=e81]
          - paragraph [ref=e82]: Escríbenos y te responderemos lo antes posible.
          - list [ref=e83]:
            - listitem [ref=e84]:
              - generic [ref=e85]: Teléfono
              - text: (054) 000 000
            - listitem [ref=e86]:
              - generic [ref=e87]: Correo
              - text: correo@tuinstituto.edu.pe
            - listitem [ref=e88]:
              - generic [ref=e89]: Horario de atención
              - text: Lunes a viernes, 8:00 a. m. a 5:00 p. m.
          - link "Escribir por WhatsApp" [ref=e90] [cursor=pointer]:
            - /url: https://wa.me/51000000000
        - generic [ref=e91]:
          - generic [ref=e92]: Nombre
          - textbox "Nombre" [ref=e93]
          - generic [ref=e94]: Tu correo
          - textbox "Tu correo" [ref=e95]
          - generic [ref=e96]: Mensaje
          - textbox "Mensaje" [ref=e97]
          - button "Enviar mensaje" [ref=e98] [cursor=pointer]
          - status
      - generic [ref=e100]:
        - heading "Ubicación" [level=2] [ref=e101]
        - paragraph [ref=e102]: Visítanos en nuestra sede.
        - iframe [ref=e103]
        - paragraph [ref=e104]: "Dirección: escribe aquí la dirección exacta, Mollendo, Islay, Arequipa."
      - generic [ref=e106]:
        - heading "Noticias" [level=2] [ref=e107]
        - paragraph [ref=e108]: Lo último que pasa en el instituto.
        - generic [ref=e109]:
          - article [ref=e110]:
            - time [ref=e112]: Diciembre de 2026
            - heading "Celebramos el 43 aniversario institucional" [level=3] [ref=e113]
            - paragraph [ref=e114]: Cada aniversario es una oportunidad para mirar el camino recorrido y reafirmar el compromiso con las nuevas generaciones de profesionales. Toda la familia basadrina celebra con orgullo un año más de vida institucional.
            - button "Leer la noticia Celebramos el 43 aniversario institucional" [ref=e115] [cursor=pointer]: Leer más
          - article [ref=e116]:
            - time [ref=e118]: Diciembre de 2026
            - heading "Reinado de la institución" [level=3] [ref=e119]
            - paragraph [ref=e120]: Estudiantes, docentes y personal administrativo disfrutaron del certamen de Miss y Mister Basadrino 2026, una de las jornadas más esperadas del calendario festivo.
            - button "Leer la noticia Reinado de la institución" [ref=e121] [cursor=pointer]: Leer más
          - article [ref=e122]:
            - time [ref=e124]: Diciembre de 2026
            - heading "Futuro licenciamiento de la institución" [level=3] [ref=e125]
            - paragraph [ref=e126]: El instituto trabaja de manera planificada para alcanzar el licenciamiento institucional y cumplir las Condiciones Básicas de Calidad del Ministerio de Educación.
            - button "Leer la noticia Futuro licenciamiento de la institución" [ref=e127] [cursor=pointer]: Leer más
    - contentinfo [ref=e128]: © 2026 IESTP Jorge Basadre. Todos los derechos reservados.
  - generic [ref=e129]: mobile
```