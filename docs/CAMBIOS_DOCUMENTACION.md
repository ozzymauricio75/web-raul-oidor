# Revisión de documentación — 2026-12-20

Alcance de esta revisión: 7 documentos + repositorio (`proyecto.zip`). **No se modificó código del repositorio.** No se alteró la línea base (147 h + 22,05 h de reserva; COP 3.000.000). Todo cambio está marcado `[v+]` dentro de cada documento y es **propuesta hasta que el propietario la apruebe** (SPEC §14).

## 1. Decisiones tomadas (y por qué)

| ID | Decisión | Motivo | Documentos |
|----|----------|--------|-----------|
| D1 | Se mantienen las rutas de los documentos (`/es/casos-proyectos`, `/es/servicios`, `/es/sobre-mi`, `/es/contacto`; EN equivalentes). Detalle de proyecto en `/casos-proyectos/[slug]`. Etiqueta de menú «Proyectos». | Mi maqueta usaba `/proyectos`; los docs ya estaban aprobados. Se corrige la maqueta/prompt, no los docs. | SPEC, ARQUITECTURA, SEO |
| D2 | Confidencialidad: sin nombres ni logos de clientes en el sitio público; sí en el CV. | Instrucción del propietario. El repo la incumple (ver H-02). | SPEC §5.1, ADR-13, SEO, PRUEBAS P22 |
| D3 | Cifras únicas en `siteConfig.cifras` (+20 personas, USD 200K–1M, 3.700 colaboradores, 40 puntos de venta, 8 módulos, 10 sectores). | Evitar contradicciones entre vistas e idiomas. | SPEC RF-19, MODELO_CONTENIDO, P21 |
| D4 | Objetivo dual (empleo y clientes), «Maestría en Gerencia de Proyectos (en curso)» sin certificaciones, sin sesgo «Latinoamérica». | Instrucciones del propietario. | SPEC, SEO |
| D5 | Todo el contenido desde JSON, incluido el Home. | El Home actual está escrito a mano en `.astro`; contradice ADR-04 y hace inviable cualquier edición posterior. | ADR-12, MODELO_CONTENIDO, P24 |
| D6 | Maquetación única: escala `--u` en escritorio, unidades reales ≤900 px, cortes 900/640, menú hamburguesa accesible, reglas de foto. | Responsive y consistencia tipográfica pedidos por el propietario. | SISTEMA_DISENO v1.2, ADR-12, plan-responsividad, P19/P20/P23 |
| D7 | Formulario simulado (`formEnabled=false`), sin `PUBLIC_FORM_ACTION` ni `mailto`; en producción no se muestran éxitos falsos. `whatsapp: null` hasta aprobación. | Docs: sin envío real hasta política de privacidad; sin teléfonos privados sin aprobación. Mi prompt anterior lo contradecía. | SEGURIDAD §13.1, MODELO_CONTENIDO, AGENTS |
| D8 | CV e imágenes en `public/cv/` y `public/images/` versionados. | `.gitignore` los excluye; no llegarían a producción. | MODELO_CONTENIDO §6.3, AGENTS |
| D9 | ADR-11: editor Decap (gratuito, sin dependencias npm, PR hacia `develop`). **Contradice ADR-05.** | Solicitud de autonomía del propietario. | ADR, SPEC §10.3, ARQUITECTURA |
| D10 | Raíz `/` redirige estáticamente a `/es/`. | Evitar 404 en la raíz; requiere aprobación. | ARQUITECTURA, SEO |
| D11 | Control de cambios CC-01 con horas «a estimar». | No inventar horas; la línea base no se toca. | PLAN, DESCOMPOSICIÓN |
| D12 | Inter alojada localmente. | Privacidad (IP a terceros) y dependencia externa. | SISTEMA_DISENO, SEGURIDAD |
| D13 | Pruebas P19–P24 propuestas; las 18 vigentes no cambian. | Cubrir decisiones nuevas. | PRUEBAS |

## 2. Hallazgos en el repositorio real (no corregidos; requieren orden)

- **H-01** Home escrito con posicionamiento absoluto y texto en `src/pages/{es,en}/index.astro`; no lee JSON (solo siteConfig/navigation/footerLegal).
- **H-02** `public/assets/cafam.jpg`, `omega.jpg`, `herpo.jpg` con `alt` «CAFAM», «Omega Suite CRM», «HERPO ERP»; también SPEC §5.1 original y una captura en `references/`.
- **H-03** `footerLegal`: «© 2006»; debería ser 2026.
- **H-04** `home.json`: «empresas de Latinoamérica», kicker antiguo «LIDERAZGO TECNOLÓGICO», y `profileImage` con ruta `/public/images/...` (Astro sirve `/images/...`).
- **H-05** `siteConfig` trae correo, URL de AutoWorkIA y dominio que parecen reales mientras los docs los declaran placeholders: confirmar.
- **H-06** Google Fonts externo y CSP incrustada en `<meta>`.
- **H-07** `.gitignore` excluye CV y foto: no se despliegan.
- **H-08** `specs/plan-responsividad-home.md` figura «Implementado» pero con un solo corte en 700 px.

## 3. Decisiones que necesito del propietario

1. CC-01 (alcance adicional) y horas por punto. 2. ADR-11 (Decap). 3. ADR-12 y ADR-13. 4. Redirección de `/`. 5. Teléfono/WhatsApp público. 6. Confirmar correo, dominio y URL de AutoWorkIA reales. 7. Versionar CV y foto en `public/`.

## 4. Lo que NO cambié
Presupuesto, horas, stack, rutas aprobadas, analítica excluida, git flow, 18 pruebas existentes, y el código del repositorio.

## 5. Actualización 2026-12-23 (implementación)
- Correo de contacto: ozzymauricio75@gmail.com. Agenda: Cal.com (`bookingUrl`). `contactEmail` ya no es el correo del dominio.
- «Agenda un diagnóstico» y «Reservar» llevan a Cal.com; el diagnóstico es la llamada de 30 min.
- Sobre mí: rol sin empleador («Project Manager / Tech Manager y Automation Specialist»).
- Tarjeta 4 de automatización: invitación a agendar (sin caso inventado). Las tarjetas 1 a 3 enlazan a su detalle. La reportería PMO ya era la tarjeta 1.
- LinkedIn de Contacto apuntaba a `#form` con texto «usuario»: corregido.
- Formulario: consentimiento, honeypot, tiempo mínimo, límite de envíos, endpoint configurable. Envío real sigue apagado (propuesta pendiente de n8n y revisión legal de la política).
- Nuevas rutas: `/es/politica-de-privacidad/`, `/en/privacy-policy/` (enlace en el pie de las vistas internas; el pie del Inicio se añadió el 2026-12-24).
- CV ES/EN generados desde la hoja de vida del propietario y publicados en `public/cv/`.
- Cifras a conciliar entre CV y sitio: CV dice 15+ años y 3.500 empleados; el sitio dice +10 años y 3.700 colaboradores. El CV también lista cursos y certificaciones, mientras el sitio no menciona ninguna.

## 6. Actualización 2026-12-24 (ajustes v4)
- Dominio oficial del sitio: `https://rmoidor.com` (`astro.config.mjs`, `robots.txt`, `site.json`). AutoWorkIA mantiene su URL.
- Formulario: el botón «Enviar» permanece deshabilitado hasta marcar la casilla de privacidad (`form.js`, `aria-disabled`, mensaje de ayuda ES/EN). La validación del servidor sigue siendo obligatoria. `formEnabled` sigue en `false`.
- Enlace «Privacidad» / «Privacy» añadido al pie del Inicio (ES y EN).
- Cifras conciliadas con el sitio: +10 años y 3.700 colaboradores (CV ES/EN actualizados).
- Cifra del 30 %: se redacta como «mejoras de eficiencia de hasta 30 % en operaciones críticas» en Sobre mí, en el detalle del proyecto ERP/CRM de seguridad y en el CV.
- CV: lista de cursos ordenada por relevancia (n8n, Ingeniería de Software, Scrum, Power BI, Python, ICESI); se retira «Email Marketing».
- Pendientes por confirmar con el propietario: fecha de inicio en STP Networks (2021 CV vs 2022 web) y cargo/periodo en Global Service World.

## 7. Actualización 2026-12-27 (v5)
- Imágenes de proyectos: 8 capturas reales reemplazan los marcadores en las tarjetas de `/es/casos-proyectos/` y `/en/cases-projects/`. Están en `public/images/proyectos/<slug>.webp` (1400 px, ~390 KB en total), `object-fit: cover`, carga diferida, textos alternativos genéricos por sector (sin nombres de clientes). Las 2 automatizaciones (PMO y reunión a tarea) conservan el marcador «Imagen de ejemplo». Las imágenes de prueba (`sector-*.jpg`, marcadores `.ph`) se conservan en el repositorio.
- Correspondencia: seguridad privada → erp-crm-seguridad-privada; energía → plataforma-comercial-energia; droguería → ecommerce-cadena-droguerias; Herpo → erp-cadena-almacenes; domicilios → domicilios-cadena-droguerias; litográfico → plataforma-operativa-litografia; Toqui → app-web-empresa-inversiones; polla futbolera → app-mundial-consumo-masivo.
- ADVERTENCIA de confidencialidad: varias capturas muestran logos o nombres de clientes (Omega, Cafam, La Rebaja, Herpo/Pance, Toqui, Bonfiest, Surtigas/GdO, Ecoprint). Es decisión del propietario; para anonimizar, reemplazar el archivo .webp con el mismo nombre.
- Formulario: el botón «Enviar» inicia desactivado y se activa solo cuando nombre, correo válido, mensaje y casilla de privacidad están completos. Transición suave y animación breve al activarse (se desactivan con `prefers-reduced-motion`), campos obligatorios con asterisco, aviso de ayuda visible, `aria-invalid` en correo incorrecto. El servidor (n8n) debe volver a validar.

## 8. Actualización 2026-12-27 (v6)
- Tarjeta destacada del listado de proyectos: la captura se muestra completa (`object-fit: contain` sobre fondo gris claro) para no recortar los lados.
- Inicio, sección «Mi trayectoria / Proyectos destacados» (ES y EN): las 3 tarjetas usan ahora las capturas reales (seguridad privada, droguería, prendas de vestir) en lugar de `sector-*.jpg`, que siguen en el repositorio.
- Automatizaciones: `reporteria-pmo-automatica.webp` y `reunion-a-tarea.webp` reemplazan los marcadores «Imagen de ejemplo». Con esto, los 10 proyectos tienen imagen (corrige §7, que indicaba 2 marcadores).
- Revisado sin desbordes en 390, 768, 1024 y 1280 px, ES y EN.

## 9. Actualización 2026-12-27 (v7)
- Imágenes de proyectos: se recortó el borde (28 px) de las capturas que traían esquinas oscuras incrustadas (seguridad privada, droguería, domicilios, litográfico). No era transparencia: los bordes redondeados de la captura de pantalla ya estaban en el archivo.
- Todas las imágenes se normalizaron a proporción 1400:749 (rellenando abajo con el color del borde cuando era necesario) y las tarjetas pequeñas usan esa misma proporción (`aspect-ratio`), de modo que `object-fit: cover` ya no recorta los lados (corrige el corte del logo de Pance en la tarjeta de prendas de vestir).
- Energía: se reemplazó la miniatura del video por la captura del hero de la página («Energía Solar + Almacenamiento para tu hogar»).
- Para añadir o cambiar imágenes futuras: usar proporción cercana a 1400:749 (≈1,87:1) y sin bordes redondeados ni sombras.

## 10. Actualización 2026-12-27 (v8) — despliegue, seguridad y rendimiento
- Despliegue: añadidos `netlify.toml`, `public/_headers`, `public/_redirects`, `404`, `favicon.svg/.ico`, `.nvmrc`. Guía completa en `docs/DESPLIEGUE_NETLIFY.md` (incluye el DNS actual de Dongee, los cambios del día de la publicación y la reversa).
- Dependencias: Astro 4.16.19 → **7.5.3**. `pnpm audit` pasó de 34 avisos (2 críticos, 8 altos) a **0**, fijando `css-what >=8.1.0` y `domutils >=4.1.0` mediante `pnpm.overrides` (dependencias transitivas de `svgo`). El HTML generado es equivalente al anterior (comparación normalizada de 36 archivos de texto). **Requiere Node >= 22.23.4** (campo `engines` y `.nvmrc`).
- CSP sin scripts en línea: el cálculo de `--u` pasó a `public/scripts/u.js` y los mensajes del formulario a un bloque JSON (`#form-msg`) leído por `form.js`. Verificado sin violaciones de CSP en 10 páginas × 2 anchos.
- HSTS sin `includeSubDomains` (mail./ftp. apuntan a Dongee).
- Lighthouse local (móvil simulado, 2026-12-27): rendimiento 98–100, accesibilidad 100, buenas prácticas 100, SEO 100; LCP 1,5–2,4 s, CLS 0, TBT 0–10 ms. Son mediciones locales sin compresión del servidor: confirmar con PageSpeed Insights ya publicado.
- Correcciones de accesibilidad: encabezados de Contacto (h3 → h2), contraste del enlace de privacidad (#1d5fc4), icono de LinkedIn dibujado como trazo (sin texto decorativo), `fetchpriority="high"` en la imagen principal del Inicio, favicon.


## 11. Versión 9 (2026-12-28)
- Home (ES/EN): imagen decorativa de la ciudad con `alt=""`, `loading="lazy"` y `decoding="async"`.
- Formulario: límites de longitud (`maxlength` 100/254/120/3000) en ES y EN para coincidir con el servidor.
- **Corrección**: `form.js` leía los campos por nombre en español; en `/en/contact/` habría fallado al enviar. Ahora lee por id y se probó el envío en ES y EN contra un servidor simulado (ambos envían el JSON correcto, sin errores).
- Nuevo `docs/n8n/` con el flujo importable, el código de validación y la guía de activación. El formulario sigue apagado.

## 12. Versión 9.1 (2026-12-28)
- `public/_redirects`: las entradas del blog antiguo de WordPress (`/2024/*`, `/2025/*`, `/2026/*`, `/category/*`, `/tag/*`, `/author/*`, `/feed/*`, `/blog/*`) redirigen 301 al Inicio en español. Se usan años concretos y no un comodín genérico para no chocar con las páginas nuevas.

## 13. Versión 10 (2026-12-28)
- Política de privacidad (ES y EN) reemplazada por el texto ampliado: plazos legales de respuesta (10 y 15 días hábiles con prórrogas), 12 meses de conservación, proveedores reales (Google Gmail/Sheets, servidor propio de automatización, Netlify, Cal.com), frase sobre datos sensibles y menores, registros técnicos del alojamiento.
- Contacto únicamente por correo (decisión del titular: sin teléfono ni dirección). **Pendiente para el abogado:** el art. 13 del Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) lista nombre, domicilio, dirección, correo y teléfono del responsable como contenido mínimo de la política; confirmar si basta con lo publicado.
- Fecha de entrada en vigencia y última actualización: 28 de diciembre de 2026.
- `version_politica` en el flujo de n8n pasa de `borrador-2026-12` a `2026-12-28`. Si ya importaste el flujo, edita ese valor en el nodo "Validar y normalizar" (o reimporta el JSON).
- El formulario sigue apagado hasta que el abogado revise esta política.

## 14. Versión 11 (2026-12-28)
- Política de privacidad: sección 1 con los datos del responsable en una tarjeta (nombre, domicilio Jamundí - Valle del Cauca, correo y teléfono), con correo y teléfono como enlaces. Con esto la política incluye el contenido mínimo del art. 13 del Decreto 1377 de 2013 (nombre, domicilio, correo y teléfono). Lo que sigue pendiente de confirmar con un abogado es si hace falta además una dirección.
- Política de privacidad: nuevo diseño (viñetas visibles, separadores entre secciones, mejor espaciado y lectura en celular).
- CV: los botones abren el PDF en pestaña nueva (`target="_blank"`); solo "Descargar perfil ejecutivo" (Sobre mí) fuerza la descarga.
- **Formulario habilitado**: `site.json` con `formEnabled: true` y `formEndpoint` apuntando al webhook de n8n; `public/_headers` agrega el dominio de n8n a `connect-src` del CSP. Probado con servidor simulado en ES y EN con el CSP aplicado.
- Para apagar el envío otra vez: `formEnabled: false` en `src/data/site.json`.
- Pendiente: quitar la dirección temporal de Netlify de los orígenes permitidos (CORS) del nodo Webhook en n8n cuando ya no se use.
