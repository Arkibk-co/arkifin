# Notas para Claude

- App estática de una sola página: `index.html` (HTML + CSS + JS sin dependencias de compilación), `sw.js` (service worker), `app.webmanifest`, `vendor/chart.umd.js` (Chart.js 4.4.1), `icons/`.
- Idioma de la interfaz: español de México. Marca ARKIBK Plans: Playfair Display / Cormorant Garamond para títulos, DM Sans para interfaz, logo de trazo fino, paletas en `PRESETS`.
- Datos: `localStorage`, claves `ak.app.v1.doc/<id>`: `m-YYYY-MM` (movimientos del mes `{i,d,a,x,m,t,c,s,k?,p?}`), `b-YYYY-MM` (presupuesto), `cfg`, `cuentas`, `ahorros`, `inversiones`, `deudas`, `metas`. `t`: i ingreso, g gasto, n interno. `k:1` = por catalogar. `s`: m manual, c CSV, s traspaso.
- No hay backend ni datos de ninguna persona en el repositorio. Nunca agregues datos reales, claves de API ni rastreadores.
- Cada cambio publicado: sube `APP_VER` en `index.html` y `VERSION` en `sw.js` al mismo valor (semver), si no, los teléfonos instalados no reciben la mejora.
- Prueba con un servidor local (`python3 -m http.server`) en vista de teléfono (390 px) antes de publicar.
