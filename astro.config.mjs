import { defineConfig } from 'astro/config';

// Strona jest publikowana na GitHub Pages pod adresem
// https://dominikpochopien.github.io/Strona-Portfolio/
export default defineConfig({
  site: 'https://dominikpochopien.github.io',
  base: '/Strona-Portfolio',
  // Wyłącza pasek narzędzi Astro (ikony na dole ekranu), który widać tylko przy `npm run dev`.
  devToolbar: { enabled: false },
  // Cały CSS trafia do HTML: strona ma jedną podstronę, więc to o jedno blokujące zapytanie mniej.
  build: { inlineStylesheets: 'always' },
});
