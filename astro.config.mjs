import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.kunj.company',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
