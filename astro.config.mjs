import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rmoidor.com',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { format: 'directory' },
});
