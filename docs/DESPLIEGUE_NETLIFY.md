# Despliegue en Netlify — rmoidor.com

Sitio estático (Astro). Rama de producción: `main`. Rama de revisión: `develop`.
Fecha de esta guía: 2026-12-27.

## 1. Requisitos locales
- Node **>= 22.23.4** (el repositorio incluye `.nvmrc` con 22.23.5). Comprobar con `node -v`.
- pnpm. Instalar dependencias con `pnpm install` y compilar con `pnpm run build` (salida en `dist/`).

## 2. Archivos de configuración (ya incluidos)
| Archivo | Qué hace |
|---|---|
| `netlify.toml` | Comando de compilación, carpeta publicada (`dist`) y versión de Node. |
| `public/_headers` | Cabeceras de seguridad (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP) y caché. |
| `public/_redirects` | `/` según idioma del navegador, `www` al dominio principal, rutas de WordPress y plantilla de URLs antiguas. |
| `src/pages/404.astro` | Página 404 bilingüe (Netlify la sirve como `404.html`). |
| `public/favicon.svg` y `favicon.ico` | Iconos del sitio. |

## 3. Crear el sitio en Netlify (lo hace el propietario)
1. Entrar a Netlify con la cuenta de GitHub y autorizar el repositorio.
2. «Add new site» → «Import an existing project» → GitHub → repositorio → rama `main`.
3. Netlify lee `netlify.toml`; no hay que cambiar nada. «Deploy».
4. Probar todo en la URL temporal `algo.netlify.app` (ES y EN, móvil y escritorio, formulario apagado, enlaces, PDF del CV).
5. En «Domain management» añadir `rmoidor.com` y fijarlo como dominio primario (Netlify redirige `www` al principal). Anotar los valores DNS que Netlify muestre.

## 4. DNS en Dongee (zona actual de rmoidor.com, TTL 600)
Los servidores DNS del dominio son `NS1/NS2/NS3.DONGEE.COM`; el DNS se edita en el cPanel de Dongee. **No cambiar nada hasta que el paso 3.4 esté aprobado.**

Respaldo (estado anterior):
- A `rmoidor.com` → `116.202.3.151`
- CNAME `www` → `rmoidor.com`
- CNAME `mail` → `rmoidor.com`, CNAME `ftp` → `rmoidor.com`
- MX `rmoidor.com` prioridad 0 → `rmoidor.com`
- TXT SPF `v=spf1 mx a include:_spf.dongee.com ~all`, más TXT `_cpanel-dcv-test-record` y `_acme-challenge` (se dejan igual).

Cambios el día de la publicación:
1. A `rmoidor.com`: `116.202.3.151` → valor que indique Netlify.
2. CNAME `www`: `rmoidor.com` → `algo.netlify.app` (el de su sitio).
3. `mail` y `ftp`: eliminar los CNAME y crear registros **A** con `116.202.3.151`, para que sigan apuntando a Dongee.
4. MX: destino `rmoidor.com` → `mail.rmoidor.com` (prioridad 0).
5. Esperar la propagación (unos 10 min) y el certificado HTTPS automático de Netlify.

Reversa: volver el A a `116.202.3.151` y el CNAME de `www` a `rmoidor.com`.

Efecto: el WordPress de Dongee deja de verse en `rmoidor.com` (el hosting sigue existiendo). Antes del cambio exportar el contenido (WordPress: Herramientas → Exportar) y conservar el hosting unos días.

## 5. Redirecciones de URLs antiguas (pendiente)
En `public/_redirects` hay una plantilla comentada. Antes de cambiar el DNS, listar las páginas del WordPress actual y añadir una línea por página (por ejemplo `/sobre-mi  /es/sobre-mi/  301`).

## 6. Formulario real (pendiente)
- Crear el webhook en n8n y completar `formEndpoint` y `formEnabled` en `src/data/site.json`.
- **Añadir el dominio del webhook a `connect-src` en `public/_headers`** (por ejemplo `connect-src 'self' https://n8n.ejemplo.com`); si no, el navegador bloqueará el envío.
- El servidor debe volver a validar todo (campos, correo, consentimiento, campo trampa vacío) y limitar el ritmo de envíos.
- Mantener el formulario apagado hasta que un abogado revise la política de privacidad.

## 7. Verificación posterior a la publicación
- PageSpeed Insights / Lighthouse sobre `https://rmoidor.com/es/` y `/en/`.
- securityheaders.com y Mozilla Observatory (cabeceras), SSL Labs (certificado).
- Probar que `www.rmoidor.com` redirige a `rmoidor.com` y que `/` lleva a `/es/` o `/en/`.
- Search Console: añadir la propiedad y enviar `https://rmoidor.com/sitemap.xml`.

## 8. Notas de seguridad
- HSTS sin `includeSubDomains` a propósito: `mail.` y `ftp.` apuntan a Dongee y pueden no tener certificado válido.
- CSP: `script-src 'self'` (sin scripts en línea). Los estilos en línea (`style="--x:…"`) exigen `style-src 'unsafe-inline'`.
- Auditoría de dependencias: `pnpm audit` sin vulnerabilidades conocidas (ver `CAMBIOS_DOCUMENTACION.md` §10).
