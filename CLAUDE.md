# Fartucando

PWA de menús semanales sanos (comida y cena) con lista de la compra y precios reales de Alimerka. Inspirada en la idea de Whipp, para Asturias.

## Stack
- Vite + React 19 + TypeScript (estricto), sin backend. Datos del usuario solo en `localStorage` (`src/lib/useGuardado.ts`).
- pnpm (`.npmrc`: versiones exactas, sin scripts de instalación, 24 h de antigüedad mínima).
- Despliegue: GitHub Pages con `.github/workflows/pages.yml` al hacer push a `main` (`base: './'` en Vite).

## Comandos
- `pnpm dev` / `pnpm build` / `pnpm preview`
- `pnpm test` (vitest) · `npx tsc -b` · `pnpm lint` (oxlint)
- `node scripts/iconos.mjs` regenera los PNG de la PWA.

## Estructura
- `src/data/recetas.ts`: recetas (cantidades por persona). `ingredientes.ts`: nutrición por 100 g y sección. `precios-alimerka.json`: producto de Alimerka por ingrediente.
- `src/lib/planner.ts`: genera el menú (arranques aleatorios + mejora local), lista de la compra con packs completos o granel, nutrición. Tests en `planner.test.ts`.
- `public/sw.js` + `manifest.webmanifest`: instalable y sin conexión.

## Notas
- Precios: tomados a mano de alimerkaonline.es (entrada como invitado). La actualización automática está pendiente de decisión: la web está tras Cloudflare y su robots.txt prohíbe `/on/demandware.store/` (buscador y login de invitado). Las páginas de categoría (`/<id_categoria>`) y de producto (`/<pid>.html`) sí están permitidas.
- Toda receta nueva necesita sus ingredientes en `ingredientes.ts` y `precios-alimerka.json` (lo comprueba un test).
