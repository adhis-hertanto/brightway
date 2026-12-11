// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://adhis-hertanto.github.io/brightway/
export default defineConfig({
  site: 'https://adhis-hertanto.github.io',
  base: '/brightway',
  trailingSlash: 'ignore',
  build: { format: 'directory' }
});
