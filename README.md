# VektraPlay — Gestión de clientes y suscripciones de streaming

App web de un solo archivo (`index.html`), sin servidor ni instalación.
Los datos se guardan en el navegador (localStorage); usa **Exportar respaldo** de vez en cuando.

## Qué incluye
- **Dashboard:** clientes que vencen en los próximos 3 días.
- **Clientes:** usuario, código de activación, plazo (1, 3, 6 o 12 meses), monto del plan, vencimiento, renovación, cambio rápido de fecha y recordatorio en calendario (Google Calendar o .ics).
- **Paneles IPTV:** control de créditos.

## Publicar en GitHub Pages
1. Sube `index.html` al repositorio (reemplaza el anterior si ya existe).
2. En el repositorio: **Settings → Pages → Branch: main → carpeta / (root) → Save**.
3. Tu app queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
