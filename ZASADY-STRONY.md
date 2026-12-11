# Zasady strony

Każda zmiana na stronie (nowa sekcja, projekt, zdjęcie, tekst, styl) ma spełniać te zasady.
Na końcu jest krótka lista do odhaczenia przed commitem.

Strona: https://dominikpochopien.github.io/Strona-Portfolio/
Technologia: Astro 5, strona statyczna, publikacja przez GitHub Actions na GitHub Pages.

---

## 1. Responsywność

**Strona ma działać od 320 px (mały telefon) do 1920 px (duży monitor) i wyżej.**

Sprawdzane szerokości: **320, 390, 768, 1024, 1280, 1440, 1920 px**.
W przeglądarce: F12, potem Ctrl+Shift+M i wpisz szerokość.

Progi układu używane na stronie (nie wymyślaj nowych bez potrzeby):

| Próg | Co się dzieje |
|---|---|
| `≤ 379px` | kafelki w panelach jeden pod drugim |
| `≤ 520px` | małe karty projektów w jednej kolumnie |
| `≤ 900px` | menu chowa się pod przycisk, wszystko w jednej kolumnie |
| `901–1100px` | małe karty projektów po dwie |
| `≤ 1579px` | odręczne notatki są **nad** kartami |
| `≥ 1580px` | odręczne notatki są **z boku** kart (jest miejsce na marginesie) |

Zasady:

- **Nic nie może wychodzić poza ekran.** Na każdej szerokości `document.documentElement.scrollWidth`
  ma być równe szerokości okna (brak poziomego przewijania).
- Kolumny w siatce: `minmax(0, 1fr)`, a nie samo `1fr`. Inaczej duże zdjęcie albo długie słowo
  rozepchnie kolumnę.
- Elementy we flex/grid, w których jest tekst: `min-width: 0`. Długie nazwy (np. `WojnyMagazynoweWPF`)
  łamać przez `overflow-wrap: anywhere`.
- Rozmiary czcionek nagłówków przez `clamp(min, vw, max)`, nie stałe piksele.
- Żadnych stałych szerokości w pikselach dla bloków treści; tylko `max-width`.
- Przyciski i linki do klikania palcem: minimum ok. **44 × 44 px**.
- Element ozdobny pozycjonowany `position: absolute` (strzałki, notatki) musi mieć wersję
  na wąski ekran albo być ukryty, jeśli nie ma na niego miejsca.
- Przy przestawianiu kolejności (np. panel po lewej, kafelki po prawej) zmieniaj ją tylko na
  szerokim ekranie (`order` w `@media (min-width: 901px)`). Na telefonie ma zostać naturalna kolejność.

---

## 2. Wygląd i czytelność

**Kolory** biorę wyłącznie ze zmiennych w `src/styles/global.css` (`:root`):

| Zmienna | Kolor | Do czego | Kontrast na tle |
|---|---|---|---|
| `--bg` | `#0e1116` | tło strony | |
| `--card` | `#171b22` | tło kart | |
| `--text` | `#d1d7e0` | zwykły tekst | 13,1 : 1 |
| `--text-soft` | `#8b949e` | tekst drugorzędny | 6,2 : 1 |
| `--accent` | `#3fb950` | zieleń: przyciski, aktywne elementy, strzałki | 7,4 : 1 |
| `--accent-2` | `#f0b429` | złoto: etykiety, logo, wyróżnione zdanie | 10,2 : 1 |

- Każdy tekst musi mieć kontrast co najmniej **4,5 : 1** do tła (norma WCAG AA). Wszystkie kolory
  z tabeli to spełniają. Nowy kolor: sprawdź kontrast przed użyciem (np. webaim.org/resources/contrastchecker).
- **Czcionki:**
  - Inter Tight: tekst i nagłówki
  - JetBrains Mono: etykiety, technologie, „terminalowe” wstawki
  - Caveat: tylko krótkie odręczne notatki przy strzałkach i złote zdanie na starcie
- **Caveat ma tylko znaki ASCII i polskie litery.** Inne znaki (np. „—”, „…”, emoji) przeglądarka
  pokaże innym fontem, więc w notatkach ich nie używaj.
- Zwykły tekst: minimum **16 px** (drugorzędny może mieć 14–15 px), interlinia ok. 1,5–1,6.
- Długość linii tekstu: maksymalnie ok. 70 znaków (`max-width` ok. 480–520 px dla akapitu).
- **Bez długich myślników (—).** Zamiast nich kropka, dwukropek, przecinek albo „·”.
  W zakresach dat zwykły łącznik ze spacjami: `2023 - 2024`.
- Jedna sekcja = jeden główny akcent. Złoto i zieleń nie konkurują w tym samym miejscu.
- Ozdoby (strzałki, notatki, animacje) mają pomagać, nie zasłaniać treści.

---

## 3. Dostępność (czytniki ekranu i klawiatura)

- `<html lang="pl">`, **jeden `<h1>`** na stronie, nagłówki po kolei (h2 → h3, bez przeskakiwania).
- Rzeczy klikane, które coś zmieniają na stronie, to `<button>`. Rzeczy, które prowadzą gdzieś
  dalej, to `<a href>`.
- Każdy przycisk bez tekstu (strzałki galerii, ✕, menu) ma `aria-label`.
- Ozdoby (SVG strzałek, logo w nagłówku, rozmyte tło zdjęcia) mają `aria-hidden="true"`.
  Jeśli ozdoba niesie treść, ta treść musi być też jako tekst (klasa `.sr-only`).
- Kafelki z panelami to zakładki (`role="tab"` / `role="tabpanel"`) i działają strzałkami
  na klawiaturze. Nowe interaktywne elementy też muszą działać z klawiatury.
- Widoczny fokus: `:focus-visible` z obramowaniem w kolorze akcentu. Nie usuwać `outline` bez zamiennika.
- **Animacje:** tylko gdy użytkownik nie ma w systemie ograniczenia ruchu
  (`prefers-reduced-motion: reduce` = brak animacji, treść od razu widoczna).
- Animuj tylko `transform` i `opacity` (płynnie i bez przeliczania układu). Animacje, które
  chodzą w kółko, zatrzymuj, gdy element jest poza ekranem (IntersectionObserver).

---

## 4. SEO

- `<title>`: do ok. 60 znaków, imię i nazwisko + rola. `meta description`: 120–160 znaków.
  Oba w `src/layouts/Layout.astro`.
- Link kanoniczny, Open Graph i obrazek podglądu linku (`public/og-image.jpg`, **1200 × 630 px**)
  są już ustawione. Przy zmianie wyglądu startu warto odświeżyć `og-image.jpg`.
- Dane strukturalne JSON-LD (Person, ProfilePage, projekty jako SoftwareSourceCode) generują się
  **same z `src/data/projects.ts`**. Nowy projekt wpisany w dane = od razu w JSON-LD.
- Mapa strony: `src/pages/sitemap.xml.ts`. Nowa podstrona = dopisać ją do mapy.
- **Ścieżki zawsze przez `import.meta.env.BASE_URL`** (strona działa pod `/Strona-Portfolio/`).
  Nigdy na sztywno `href="/plik"`. Linki do sekcji (`#kontakt`) są w porządku.
- Tekst linków mówi, dokąd prowadzą („Zobacz kod System Kluczykowy”, a nie „kliknij tutaj”).
- Linki zewnętrzne: `target="_blank" rel="noopener"`.
- Po publikacji sprawdzaj: PageSpeed Insights (pagespeed.web.dev) i test wyników
  z elementami rozszerzonymi Google (search.google.com/test/rich-results).

---

## 5. Czytelność dla AI i botów

Boty i narzędzia AI często **nie uruchamiają JavaScriptu**, tylko czytają surowy HTML.

- **Cała treść ma być w HTML bez JavaScriptu.** JavaScript może tylko coś dołożyć albo ukryć
  dla efektu. Wzorzec na stronie: klasa `.js` na `<html>` (dodawana w `Layout.astro`)
  i style typu `.js [data-reveal] { opacity: 0 }`. Bez JS wszystko jest od razu widoczne.
- Sprawdzenie: `Ctrl+U` (podgląd źródła) albo wyłączony JavaScript. Każde zdanie ze strony
  ma być w źródle jako zwykły tekst.
- Ważnego tekstu **nie** umieszczaj tylko w obrazku, w `canvas`, w CSS (`::before`) ani
  w atrybucie `title`. Gdy efekt wizualny tak robi (np. skaczące litery złotego zdania),
  pełne zdanie musi zostać w HTML albo w `.sr-only`, a ozdoba ma `aria-hidden="true"`.
- **Tekst nie może się dublować.** Ozdobna kopia tekstu ma być pusta w HTML (litery przez
  `content: attr(data-ch)`), żeby narzędzia wyciągające tekst nie widziały go dwa razy.
- Między elementami w HTML zostawiaj spacje (np. `{item.label} </a>`), żeby tekst wyciągnięty
  ze strony nie sklejał słów („ProjektyUmiejętności”).
- Panele z opisami projektów są w HTML wszystkie naraz (niewidoczne mają `hidden`), więc
  bot widzi opis każdego projektu, nie tylko pierwszego.
- **Jedno źródło prawdy:** fakty (daty, firmy, technologie, certyfikaty) są zgodne z CV.
  Projekty i doświadczenie zmieniam w `src/data/`, nie w kilku miejscach naraz.
- **Żadnych zmyślonych liczb ani treści** (fałszywe statystyki, przykładowe wpisy, „lorem ipsum”).

---

## 6. Obrazki

**Gdzie trzymać:** `src/assets/` (Astro samo robi z nich WebP w kilku rozmiarach).
`public/` tylko dla plików, które muszą mieć stały adres (favicon, `og-image.jpg`, `apple-touch-icon.png`).

| Folder | Co | Jak wpisać |
|---|---|---|
| `src/assets/projects/` | zrzuty ekranu projektów | `images: ['projects/nazwa.webp']` w `projects.ts` |
| `src/assets/experience/` | loga firm | `images: ['experience/logo-nazwa.webp']` w `experience.ts` |
| `src/assets/blog/` | zdjęcia do wpisów | `image: 'blog/nazwa.webp'` w `index.astro` |

**Przygotowanie pliku:**

- Format: **WebP**. Zrzuty ekranu jakość ok. 90, zdjęcia ok. 80–85.
- Najdłuższy bok: **maksymalnie 1600 px** (Astro i tak zmniejszy pod ekran).
- Zrzut ekranu najlepiej 16:9 albo 16:10. Panel pokazuje go w całości, a puste miejsce wypełnia
  rozmytym tłem.
- Zdjęcia z telefonu: **usuń dane EXIF** (w tym lokalizację GPS) przed dodaniem do strony.
  Przy eksporcie do WebP zwykle znikają same.
- **Loga** w doświadczeniu: wszystkie na tej samej planszy **800 × 600 px**, przycięte z pustych
  marginesów i dopasowane tak, żeby wyglądały na równie duże (wąskie loga szersze, kwadratowe wyższe).
  Tło planszy = tło logo (zwykle białe).
- Logo i ikony najlepiej jako **SVG**, oczyszczone z dodatków edytora (Inkscape: „Zapisz jako →
  Zoptymalizowany SVG”). Małe SVG można wpisać prosto w kod (jak logo w nagłówku).
- **Nazwy plików:** małe litery, bez polskich znaków i spacji, słowa łączone `-`:
  `kingdom-defense-poziom-3.webp`, `logo-rekord-si.webp`.
- Nieużywane zdjęcia usuwam z `src/assets/` (inaczej i tak trafiają do zbudowanej strony).

**W kodzie:**

- Zawsze komponent `<Image />` z `astro:assets` (przez `img()` z `src/data/images.ts`),
  z `widths` i `sizes`. Daje WebP, kilka rozmiarów i wymiary (strona nie skacze przy wczytywaniu).
- **`alt` opisuje, co widać**, po polsku, konkretnie: „Kingdom Defense: poziom Rzeka Mostów z wieżami
  i bossem”, a nie „zdjęcie” czy „screenshot”. Ozdoby: `alt=""`.
- `loading="lazy"` dla wszystkiego poza pierwszym ekranem.
- Nie wstawiaj zdjęć z innych stron przez link i nie publikuj zdjęć osób bez ich zgody.

---

## 7. Szybkość

- **Fonty lokalnie** (`src/styles/fonts.css`), WOFF2, przycięte do polskich znaków,
  `font-display: swap`, fonty pierwszego ekranu z `preload`. Nie wracać do Google Fonts.
- Bez ciężkich bibliotek JS (jQuery, sliderów, animacji). Małe skrypty w komponentach wystarczą.
- Nowe zdjęcia przez `<Image />` (punkt 6), nigdy pełnowymiarowy plik z telefonu.
- Cel w Lighthouse (F12 → Lighthouse) na telefonie: **Performance ≥ 90**,
  **Accessibility, Best Practices, SEO = 100**.

---

## 8. Treść

- Język: polski, prosto i konkretnie, w pierwszej osobie.
- Zgodność z CV (daty, nazwy firm, stanowiska, certyfikaty).
- Bez długich myślników (punkt 2).
- Nowe sekcje i opisy pasują stylem do istniejących (krótki opis + punkty + technologie).

---

## 9. Publikacja

1. `npm run build` musi przejść **bez błędów**.
2. `npm run preview` i sprawdzenie strony: szerokości z punktu 1, kliknięcie kafelków, galerii,
   menu na telefonie i okienka e-mail.
3. Commit z opisem po polsku, co i dlaczego zostało zmienione.
4. `git push`, potem zakładka **Actions** na GitHubie: wdrożenie musi mieć zielony ✓.
5. Sprawdzenie strony na żywo pod adresem z góry pliku.

---

## Lista przed commitem

- [ ] `npm run build` bez błędów
- [ ] Brak poziomego przewijania na 320, 390, 768, 1024, 1440 i 1920 px
- [ ] Nowe kolory tylko ze zmiennych, kontrast ≥ 4,5 : 1
- [ ] Brak długich myślników (—) w tekstach
- [ ] Treść widoczna bez JavaScriptu (Ctrl+U: tekst jest w źródle)
- [ ] Ozdoby mają `aria-hidden`, przyciski bez tekstu mają `aria-label`
- [ ] Działa z klawiatury i z wyłączonymi animacjami
- [ ] Ścieżki przez `BASE_URL`, nic na sztywno od `/`
- [ ] Zdjęcia: WebP, ≤ 1600 px, bez EXIF, przez `<Image />`, z sensownym `alt`
- [ ] Nieużywane pliki usunięte
- [ ] Fakty zgodne z CV, brak zmyślonych liczb
- [ ] Po pushu wdrożenie w Actions ma zielony ✓
