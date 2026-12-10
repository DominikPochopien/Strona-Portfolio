import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://example.com',
  // Wyłącza pasek narzędzi Astro (ikony na dole ekranu), który widać tylko przy `npm run dev`.
  devToolbar: { enabled: false },
});
