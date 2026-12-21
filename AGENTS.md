# AGENTS.md - niedieta.pl

Strona na BizCMS. **Przeczytaj najpierw `cms/AGENTS.md`** (zasady rdzenia: render bez `window`, ruch z `prefers-reduced-motion`, nagłówek bez `position: fixed`, migracje treści przy zmianie kluczy pól). Mapa plików: `README.md`.

Pułapki tej strony:

- **Szerokości w `cqw`, nie `vw`.** Na stronie (bez kontenera) `cqw` to szerokość okna; w panelu to szerokość arkusza (podgląd „Telefon” ma kontener z CMS, „Komputer” dostaje go z `src/theme.css`, `[data-cms-page-sheet]`). `vw`/`vh` w panelu liczą okno i rozsadzają układ.
- **Reset jak w starej stronie:** każdy element bez marginesu i paddingu (`:where(.cms-site) :where(*)` w `src/theme.css`); moduły CSS są pisane pod to.
- **Listy jako siatka:** liczba kolumn jawnie (`grid-template-columns: repeat(var(--count), …)`), nie `grid-auto-flow: column`. W panelu `<List>` dokleja przycisk „Dodaj” z `grid-column: 1 / -1`, który przy samych niejawnych kolumnach rozjeżdża siatkę.
- `<List>` nie przyjmuje atrybutów elementu (`data-reveal`, `style`): wrapper z `data-reveal` jest wewnątrz `<li>`, więc karta z `height: 100%` potrzebuje go też z `height: 100%`.
- Kreski rysowane ręcznie wokół tekstu z panelu (podkreślenie, skreślenie) to maski CSS z `sketchCss.ts` (deterministyczne z ziarna), nie SVG w DOM: tekst klienta może mieć dowolną długość.
- Promocje (pasek na dole i przekreślone ceny) liczą datę w `useEffect`, nigdy w renderze; w panelu ich nie ma.
