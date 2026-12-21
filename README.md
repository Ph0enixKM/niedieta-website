# niedieta.pl

Strona NieDieta (Kinga Sobańska) na BizCMS (`cms/` to submoduł `bizid-cms`). Zasady pracy z kodem: `cms/AGENTS.md` i `AGENTS.md`.

## Start

```sh
git submodule update --init
npm install
cp .env.example .env        # hasła do panelu (ADMIN_PASSWORD, DEV_PASSWORD)
npm run dev                 # strona i panel (/admin) na http://localhost:5173
```

## Co gdzie jest

| Co | Gdzie |
| --- | --- |
| Konfiguracja (motyw, sekcje, szablony, menu, kontakt, fonty w `<head>`) | `cms.config.tsx` |
| Szablony stron i kolejność sekcji | `src/templates.ts` |
| Sekcje (`defineSection` na dole pliku) | `src/components/*` |
| Nagłówek, stopka, pasek promocji (sekcje globalne) | `src/globals/` |
| Promocje: która jest dziś aktywna | `src/lib/promotions.ts` (testy obok), hook `src/lib/promo.ts` |
| Ręcznie rysowane kreski (podkreślenia, skreślenia) jako maski CSS | `src/lib/sketch.ts`, `src/lib/sketchCss.ts` |
| Jagoda 3D i odsłanianie przy przewijaniu | `src/components/Berry/`, `src/components/RevealObserver.tsx` |
| Fonty, kolory strony, resety | `src/theme.css`, fonty w `public/fonts/web/` |
| Przekierowanie `www.niedieta.pl` → `niedieta.pl` | `src/worker/before.ts`, `src/worker/www-redirect.ts` |
| Treść startowa (strony, menu, sekcje globalne) | `content/` |

## Sprawdzanie

```sh
npm test          # promocje, przekierowanie www
npm run typecheck
npm run check     # treść kontra kod, kontrast, lint a11y (to samo blokuje pre-push i build)
npm run preview   # build + Worker w wrangler dev
```

## Wdrożenie

Worker `niedieta-website` na koncie Cloudflare Pkaras.it, z domenami `niedieta.pl` i `www.niedieta.pl` (Custom Domains w `wrangler.jsonc`; www przekierowuje na niedieta.pl). Baza D1 `niedieta-website`, zdjęcia w KV `niedieta-website-media`. Wdrożenie zmian w kodzie: `npm run deploy`. Hasła do panelu to sekrety Workera (`npx wrangler secret put ADMIN_PASSWORD`). Szczegóły: `cms/README.md`.
