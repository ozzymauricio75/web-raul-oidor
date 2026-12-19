import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://raul-oidor.com',
  trailingSlash: 'always',
  // La dev toolbar de Astro 4.16 falla al consultar la última versión si no hay red
  // (latestAstroVersion undefined). Se desactiva solo en desarrollo; no afecta al build.
  devToolbar: { enabled: false },
  build: {
    format: 'directory',
  },
  // i18n por rutas: /es/ y /en/
  // Astro no tiene i18n nativo integrado; usamos páginas por idioma bajo src/pages/es/ y src/pages/en/
  // y gestionamos los hreflang/canonical manualmente en cada layout.
});
