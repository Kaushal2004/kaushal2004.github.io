import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

// Title and description come from content.json so copy lives in one place.
const content = JSON.parse(
  readFileSync(new URL('./src/data/content.json', import.meta.url), 'utf8')
);
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export default defineConfig({
  // GitHub Pages project sites live under /<repo>/: set BASE_PATH=/<repo>/ when building.
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    {
      name: 'content-meta',
      transformIndexHtml: (html) =>
        html
          .replace('__TITLE__', esc(content.meta.title))
          .replace('__DESCRIPTION__', esc(content.meta.description)),
    },
  ],
});
