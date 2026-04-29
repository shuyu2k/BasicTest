import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://e9e.me',
  vite: {
    plugins: [tailwindcss()],
  },
});
