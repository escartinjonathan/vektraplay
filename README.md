# VektraPlay — Gestión de clientes y suscripciones de streaming (PWA)

App web instalable (PWA) de un solo archivo. Funciona sin internet y guarda los datos en el
navegador del dispositivo (localStorage). Usa **Exportar respaldo** de vez en cuando.

## Qué incluye
- **Dashboard:** clientes que vencen en los próximos 3 días.
- **Clientes:** usuario, código de activación, plazo (1, 3, 6 o 12 meses), monto del plan,
  vencimiento, renovación, cambio rápido de fecha y recordatorio en calendario (Google Calendar o .ics).
- **Paneles IPTV:** control de créditos.

## Archivos (todos van en la raíz del repositorio)
| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa |
| `manifest.webmanifest` | Nombre, colores e iconos de la app instalada |
| `sw.js` | Hace que la app abra sin internet |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | Iconos |

## Publicar en GitHub Pages
1. En el repositorio: **Add file → Upload files** y arrastra todos los archivos (reemplaza los existentes).
2. **Commit changes**.
3. **Settings → Pages → Branch: main → carpeta / (root) → Save**.
4. La app queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/` (GitHub Pages usa https, requisito de las PWA).

## Instalar en el celular (Android)
1. Abre la dirección de la app en **Chrome**.
2. Pulsa **📲 Instalar app** (aparece arriba) o menú **⋮ → Instalar aplicación**.
3. Queda un icono de VektraPlay en tu pantalla de inicio.

(iPhone: Safari → Compartir → **Agregar a pantalla de inicio**.)

## Actualizar la app
Sube el nuevo `index.html` a GitHub. La app instalada se actualiza sola al abrirla con internet.
Si cambias los iconos o el manifest, sube también el número de `CACHE_VERSION` en `sw.js`.
