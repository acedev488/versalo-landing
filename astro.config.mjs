import { defineConfig } from 'astro/config';

export default defineConfig({
  // Canonical and Open Graph URLs are built from this address.
  site: 'https://versalo.example',
  build: { inlineStylesheets: 'always' },
});
