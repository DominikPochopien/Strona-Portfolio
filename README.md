# Strona-Portfolio

**Strona na żywo:** https://dominikpochopien.github.io/Strona-Portfolio/

Moje portfolio jako programisty i technika informatyka. Jedna strona, na której pokazuję projekty,
umiejętności, doświadczenie i kontakt. Zbudowana w [Astro](https://astro.build), bez frameworka
JavaScript po stronie przeglądarki: kilka małych skryptów i czysty CSS.

![Pierwszy ekran strony](docs/podglad-start.webp)

![Sekcja projektów: kafelki i panel ze zrzutem ekranu](docs/podglad-projekty.webp)

## Co jest na stronie

- **Projekty główne.** Kafelki po lewej, po kliknięciu panel ze zrzutem ekranu, opisem, technologiami i linkiem do kodu.
- **Mniejsze projekty ze studiów.** Małe karty z linkami do repozytoriów.
- **Umiejętności.** W czym mogę pomóc zespołowi: programowanie, gamedev, testy, helpdesk, hardware.
- **O mnie.** Wykształcenie, certyfikaty INF.02 i INF.03, technologie, umiejętności miękkie.
- **Doświadczenie.** Osobno praca w IT i pozostała, z logami firm.
- **Blog „Po godzinach”.** Kilka wpisów spoza pracy.
- **Kontakt.** Kliknięcie w e-mail otwiera okienko z wyborem Gmaila, Outlooka, Yahoo albo skopiowania adresu.

Dodatkowo: odręczne strzałki z podpowiedziami, animacje przy przewijaniu, układ dopasowany
do telefonu, tabletu i dużego monitora (sprawdzony od 320 do 1920 px).

## Technologie

- Astro 5 (strona statyczna)
- TypeScript (dane i skrypty)
- CSS bez bibliotek
- `astro:assets` do optymalizacji zdjęć (WebP w kilku rozmiarach, zdjęcia bloga w AVIF z WebP dla starszych przeglądarek)
- Fonty hostowane lokalnie (Inter Tight, JetBrains Mono, Caveat), bez Google Fonts
- Meta tagi Open Graph (podgląd linku), dane strukturalne JSON-LD (`Person`) dla wyszukiwarek i AI

## Uruchomienie

Wymagany Node.js 18.20.8 lub nowszy (zalecany 20 albo 22).

```bash
npm install
npm run dev      # podgląd na http://localhost:4321/Strona-Portfolio/
npm run build    # gotowa strona w folderze dist/
npm run preview  # podgląd zbudowanej strony
```

## Publikacja

Strona jest automatycznie publikowana na GitHub Pages pod adresem
**https://dominikpochopien.github.io/Strona-Portfolio/** po każdym pushu do gałęzi `main`
(workflow `.github/workflows/deploy.yml`). Adres i ścieżkę ustawia `astro.config.mjs` (`site` i `base`).

Mapa strony jest pod `/Strona-Portfolio/sitemap.xml` (generuje ją `src/pages/sitemap.xml.ts`). Strona leży
w podfolderze, więc roboty nie znajdą jej same przez robots.txt: mapę trzeba zgłosić ręcznie w Google Search Console.

## Struktura

```
src/
  assets/          zdjęcia (Astro samo je optymalizuje)
    projects/      zrzuty ekranu projektów
    experience/    loga firm
    blog/          zdjęcia do wpisów
    fonts/         fonty (jeden plik woff2 na grubość, alfabet łaciński + polskie znaki)
  components/      Header, Showcase (kafelki + panel), ProjectCard, MailMenu
  data/
    projects.ts    projekty główne i mniejsze
    experience.ts  doświadczenie (IT i pozostałe)
    images.ts      wczytywanie zdjęć z src/assets
    github.ts      nazwa użytkownika GitHuba
    site.ts        imię i nazwisko, e-mail, link do GitHuba (używane też w meta tagach)
  layouts/         szablon strony, meta tagi SEO, JSON-LD, skrypty animacji
  pages/index.astro  treść sekcji: start, umiejętności, o mnie, blog, kontakt
  styles/global.css  kolory i cały wygląd
  styles/fonts.css   deklaracje fontów (@font-face)
public/
  og-image.jpg     obrazek podglądu linku (1200×630)
  apple-touch-icon.png, favicon.svg
docs/              zrzuty ekranu do tego README
.github/workflows/ automatyczna publikacja na GitHub Pages
```

## Jak coś dodać

**Nowy projekt główny.** Dopisz obiekt na końcu tablicy `mainProjects` w `src/data/projects.ts`.
Kafelki układają się po dwa w rzędzie, więc nowy projekt stanie obok poprzedniego.

**Mniejszy projekt.** Dopisz obiekt do `sideProjects`. Pole `note` dodaje odręczną notatkę ze strzałką.

**Nowa praca.** Dopisz obiekt do `itExperience` albo `otherExperience` w `src/data/experience.ts`.

**Zdjęcie.** Wrzuć plik (PNG, JPG albo WebP) do odpowiedniego folderu w `src/assets/` i wpisz go w polu
`images`, np. `images: ['projects/moj-projekt.png']`. Kilka zdjęć tworzy galerię ze strzałkami.
Jeśli nazwa pliku będzie błędna, budowanie zatrzyma się z komunikatem, którego zdjęcia brakuje.

**Wpis na blogu.** Dopisz obiekt do tablicy `posts` w `src/pages/index.astro`. Pole `note` dodaje odręczną
notatkę ze strzałką (na szerokim ekranie obok karty, więc najlepiej przy wpisie w ostatniej kolumnie).

**Kolory i czcionki.** Zmienne na początku `src/styles/global.css`, pliki fontów w `src/styles/fonts.css`.

**Podgląd linku.** Po zmianie tytułu, opisu albo stanowiska podmień też `public/og-image.jpg`
(1200×630 px), bo to on pokazuje się przy linku na LinkedInie czy w Messengerze.

## Zasady

Wszystkie zasady (responsywność, dostępność, SEO, czytelność dla AI, zdjęcia, szybkość) są w
[ZASADY-STRONY.md](ZASADY-STRONY.md). Przed commitem warto przejść listę na końcu tego pliku.

## Autor

Dominik Pochopień
[github.com/DominikPochopien](https://github.com/DominikPochopien) ·
dominikpochopien78@gmail.com
