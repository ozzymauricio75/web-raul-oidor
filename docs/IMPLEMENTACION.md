# Implementación del sitio (2026-12-20)

## Cómo está construido
- Astro SSG. Páginas en `src/pages/{es,en}/`. Layout único en `src/layouts/Base.astro` (hreflang, canonical, JSON-LD).
- **Todo el texto visible está en JSON**: `src/content/<es|en>/<página>.json` (claves `sección.NN`) y `common.json` (menú, pie, textos de accesibilidad). Cambiar un texto = editar el JSON; ES y EN usan las mismas claves.
- Datos del sitio: `src/data/site.json` (correo, LinkedIn, CV, `formEnabled`, `whatsapp: null`). Rutas: `src/data/routes.json`.
- CSS: `public/styles/home.css` (Inicio, lienzo `--u`) e `inner.css` (vistas internas). Fuente Inter local en `public/fonts/`.
- JS: `public/scripts/home.js` y `menu.js` (menú hamburguesa accesible), `form.js` (validación; no envía nada).
- **Proyectos:** cada detalle es un JSON en `src/content/<es|en>/proyectos/<slug>.json` (mismo slug en ambos idiomas; se genera la página sola). Para agregar un proyecto: crear el JSON en ES y EN y su tarjeta en el listado. Rutas: `/es/casos-proyectos/<slug>/` y `/en/cases-projects/<slug>/`.
- Imágenes: `public/images/`. Sin imágenes ni nombres de clientes.
- `/` redirige a `/es/`. `sitemap.xml` y `robots.txt` incluidos.

## Pendiente del propietario (antes de publicar)
0. Revisar los textos de **Resultados** de los 10 proyectos: los redacté a partir del alcance, sin cifras inventadas. Ajústalos o agrega métricas reales. Las tarjetas aún muestran «Imagen de ejemplo».
1. CV: los PDF `public/cv/CV_es.pdf` y `CV_en.pdf` ya están (generados de CV_Raul_Oidor_ES/EN.docx, editables en Google Docs). Si editas el Word, exporta de nuevo a PDF y reemplaza esos dos archivos.
2. Confirmar `contactEmail`, `baseUrl`, `autoworkiaUrl`, `linkedInUrl` en `src/data/site.json`.
3. Enlaces de YouTube/Instagram eliminados (no había URL); agregarlos si existen.
4. «Reservar un diagnóstico» apunta al formulario hasta definir `bookingUrl`.
5. Política de privacidad y proveedor de formulario para activar el envío real.
6. Editor Decap (ADR-11): no incluido; requiere aprobación y OAuth.
7. `references/` contiene una captura con logo de un cliente: sácala del repositorio si se hace público.

## Formulario (2026-12-23)
- Frontend listo: casilla de consentimiento obligatoria, campo trampa (honeypot), tiempo mínimo de 3 s, máximo 3 envíos por hora por navegador, mensajes de éxito/error, política de privacidad ES/EN (`/es/politica-de-privacidad/`, `/en/privacy-policy/`).
- El envío real está apagado: `src/data/site.json` → `formEnabled: false` y `formEndpoint: null`. Se activa poniendo la URL del webhook de n8n en `formEndpoint` y `formEnabled: true`.
- Contrato del webhook (POST JSON): `nombre, correo, empresa, tipo, mensaje, consentimiento (true), idioma (es|en), sitio_web (debe venir vacío), ts (ms, carga de la página), enviado (ms)`.
- El servidor (n8n) debe volver a validar todo: campos obligatorios, correo, `consentimiento === true`, `sitio_web` vacío, `enviado - ts >= 3000`, límites de longitud, límite de envíos por IP y orígenes permitidos (CORS). El anti-spam del navegador solo frena bots simples.
- La política de privacidad es un borrador razonable (Ley 1581 de 2012). Debe revisarla un abogado antes de activar el envío. Conservación declarada: 12 meses.
- Agenda: Cal.com (`bookingUrl` en `site.json`).

## Actualización 2026-12-27
- Imágenes de proyectos: ver `docs/CAMBIOS_DOCUMENTACION.md` §7. Para cambiar una imagen, reemplazar `public/images/proyectos/<slug>.webp` (ancho recomendado 1400 px, proporción ~2:1).
- Formulario de contacto (`public/scripts/form.js`): botón desactivado hasta completar los campos obligatorios y aceptar la política; mensajes `form.hint_incomplete` en `src/content/{es,en}/contact.json`. Estilos al final de `public/styles/inner.css`.
- Dominio `https://rmoidor.com`; enlace de Privacidad en el pie del Inicio; cifras +10 años y 3.700 colaboradores; envío real aún apagado (`formEnabled:false`).

## Actualización 2026-12-27 (v8)
- Requisito: Node >= 22.23.4 (Astro 7). Si `pnpm install` falla por la versión de Node, actualizar Node (por ejemplo con nvm: `nvm install 22.23.5 && nvm use`).
- Despliegue: ver `docs/DESPLIEGUE_NETLIFY.md`. Al activar el formulario real, añadir el dominio del webhook a `connect-src` en `public/_headers`.
