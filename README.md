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
- `astro:assets` do optymalizacji zdjęć (automatyczne WebP w kilku rozmiarach)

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

## Struktura

```
src/
  assets/          zdjęcia (Astro samo je optymalizuje)
    projects/      zrzuty ekranu projektów
    experience/    loga firm
    blog/          zdjęcia do wpisów
  components/      Header, Showcase (kafelki + panel), ProjectCard, MailMenu
  data/
    projects.ts    projekty główne i mniejsze
    experience.ts  doświadczenie (IT i pozostałe)
    images.ts      wczytywanie zdjęć z src/assets
    github.ts      nazwa użytkownika GitHuba
  layouts/         szablon strony, czcionki, skrypty animacji
  pages/index.astro  treść sekcji: start, umiejętności, o mnie, blog, kontakt
  styles/global.css  kolory, czcionki i cały wygląd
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

**Wpis na blogu.** Dopisz obiekt do tablicy `posts` w `src/pages/index.astro`.

**Kolory i czcionki.** Zmienne na początku `src/styles/global.css`.

## Autor

Dominik Pochopień
[github.com/DominikPochopien](https://github.com/DominikPochopien) ·
dominikpochopien78@gmail.com
