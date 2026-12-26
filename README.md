# Parlantes Amazon — Radar en Vivo de Precios y Cupones

Aplicación web en español desplegada en **Cloudflare Workers** con respaldo automático en **GitHub Actions** para rastrear **en vivo** todos los parlantes de Amazon con enlace directo (`amazon.com/dp/{ASIN}` cuando está disponible), búsqueda en tiempo real, filtros completos, códigos promocionales copiables y cupones en página.

## Enlaces en vivo

- **Web pública (Cloudflare Workers):** https://parlantes-amazon.cruzjostin987.workers.dev
- **Estado de la API:** https://parlantes-amazon.cruzjostin987.workers.dev/api/health
- **Endpoint JSON en vivo:** https://parlantes-amazon.cruzjostin987.workers.dev/api/deals
- **Búsqueda en vivo bajo demanda:** `https://parlantes-amazon.cruzjostin987.workers.dev/api/search?q=jbl`
- **Repositorio GitHub:** https://github.com/javierf89/parlantes-amazon

## Novedades clave

- **Actualización en vivo real**:
  - Sondeo automático en pantalla cada **60 segundos** con indicador **En vivo · actualiza en XXs**, pausa automática cuando la pestaña está oculta y botón **Auto** para activar/pausar.
  - Detección de cambios en tiempo real: etiquetas **Nuevo** y **Bajó \$X.XX** con aviso discreto cuando llegan nuevas ofertas o bajadas de precio.
  - **Cloudflare Workers** usa caché *stale-while-revalidate* (`no-store` hacia el navegador) + Cron Trigger cada **15 minutos**.
  - **GitHub Actions** respalda y valida `public/data/deals.json` cada **hora**.
- **Todos los parlantes de Amazon (8 categorías)**:
  - *Bluetooth Portátil*, *Barras de Sonido*, *Hi-Fi / Bookshelf*, *Subwoofers*, *Estudio / PC*, *Inteligente / Wi-Fi*, *Fiesta / Exterior* y *Auto / Marino* — cada pestaña muestra su conteo en vivo.
- **Filtros completos y búsqueda en vivo**:
  - Buscador local + botón **Buscar en vivo** (`/api/search?q=...`) que consulta ofertas adicionales directamente en tiempo real.
  - Filtro de cupón (*Todos*, *Solo con cupón*, *Solo código promocional*, *Solo cupón en página*).
  - Filtro por **Marca** (dinámico con conteo real), **Precio Mín/Máx**, topes rápidos (`≤ $25`, `≤ $50`, `≤ $100`, `≤ $250`), **Descuento mínimo** (`15%+`, `30%+`, `50%+`) y atributos (*Link directo ASIN*, *Envío gratis US*, *Prime*, *Impermeable / IPX*).
  - Franja de **filtros activos** removibles uno a uno y botón *Limpiar filtros*.
  - Conversión opcional **USD / HNL** (con tasa aproximada editable) y tema claro/oscuro.
- **Generador directo de búsqueda en Amazon**: cubre los 9 tipos de parlantes con rango `Mín / Máx` exacto en USD, `price-asc-rank` y acceso al Centro Oficial de Cupones de Amazon US, México y España.

## Fuentes utilizadas (16 feeds RSS en vivo)

- **Slickdeals RSS (13 búsquedas)**: Bluetooth, portátiles, parlantes generales, barras de sonido, bookshelf, PC, monitores de estudio, subwoofers, Echo Dot, Sonos, fiesta/karaoke, auto/marino y cupones de Amazon.
- **DealNews RSS (3 categorías Amazon)**: *Portable Speakers*, *Speakers* y *Home Theater Systems*.

## Desarrollo y comandos

```bash
# Obtener ofertas actualizadas en local
npm run fetch

# Verificar integridad de public/data/deals.json
npm run verify

# Desplegar en Cloudflare Workers
CLOUDFLARE_ACCOUNT_ID=40b53ab61fa134033e9576e58b1f7960 npm run deploy
```

## Aviso

Los precios, existencias y cupones de Amazon cambian en cualquier momento sin previo aviso. Verifica siempre el precio final y la casilla del cupón dentro de Amazon antes de realizar una compra.
