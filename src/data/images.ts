// Zdjęcia ze src/assets/. W danych wpisujesz samą ścieżkę względem tego folderu,
// np. 'experience/inigo-zestaw-sapphire.webp'. Astro przy budowaniu strony samo robi z nich
// lekkie pliki WebP w kilku rozmiarach.
import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true },
);

export function img(path: string): ImageMetadata {
  const found = all[`../assets/${path}`];
  if (!found) {
    throw new Error(`Nie ma zdjęcia "src/assets/${path}". Sprawdź nazwę pliku i folder.`);
  }
  return found.default;
}
