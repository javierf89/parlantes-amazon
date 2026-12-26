# Parlantes Amazon — Radar de Precios y Cupones

Aplicación web en español desplegada en **Cloudflare Workers** con respaldo automático en **GitHub Actions** para encontrar siempre los parlantes más baratos de Amazon con enlace directo (`amazon.com/dp/{ASIN}` cuando está disponible), códigos promocionales copiables y cupones en página.

## Enlaces en vivo

- **Web pública (Cloudflare Workers):** https://parlantes-amazon.cruzjostin987.workers.dev
- **Estado de la API:** https://parlantes-amazon.cruzjostin987.workers.dev/api/health
- **Endpoint JSON:** https://parlantes-amazon.cruzjostin987.workers.dev/api/deals
- **Repositorio GitHub:** https://github.com/javierf89/parlantes-amazon

## Qué incluye

- **Lista ordenada de menor a mayor precio** con parlantes verificados de Amazon (excluye cables, soportes, estuches y otros accesorios).
- **Cupones reales detectados automáticamente**:
  - **Códigos promocionales** con botón *Copiar código*.
  - **Cupones en página** (*clip coupon*) con monto o porcentaje de ahorro cuando está disponible.
- **Filtros instantáneos**: buscador por marca/modelo, categorías (*Bluetooth Portátil*, *Barra de Sonido*, *Estudio / PC*, *Inteligente*, *Fiesta / Karaoke*), tope de precio (`≤ $25`, `≤ $50`, `≤ $100`), interruptor *Solo con cupón* y ordenación múltiple.
- **Conversión opcional USD / HNL** con tasa de referencia editable (aproximada).
- **Generador de búsqueda directa en Amazon** (`s=price-asc-rank`, mínimo `$10` para evitar accesorios, nodos verificados de US, y accesos directos al Centro Oficial de Cupones de Amazon US, México y España).
- **Tema claro y oscuro** persistente en el navegador.

## Arquitectura híbrida (Cloudflare + GitHub)

```text
parlantes-amazon/
├── .github/workflows/update-deals.yml   # Cron cada 4h -> actualiza public/data/deals.json
├── public/
│   ├── index.html                       # Interfaz semántica en español
│   ├── styles.css                       # Sistema visual editorial responsivo + modo oscuro
│   ├── app.js                           # Filtros, cupones, HNL/USD y generador Amazon
│   ├── favicon.svg
│   └── data/deals.json                  # Instantánea verificada (respaldo de GitHub)
├── scripts/
│   ├── fetch-deals.mjs                  # Extrae y fusiona ofertas RSS en Node.js
│   └── verify-deals.mjs                 # Valida orden, URLs, exclusiones y códigos
├── src/
│   ├── worker.js                        # Worker: /api/deals, /api/health, KV y Cron cada 2h
│   └── lib/deals-engine.mjs             # Motor RSS compartido (Node 22 + V8 Workers)
└── wrangler.jsonc                       # Assets estáticos + binding KV + Cron Trigger
```

### Doble sincronización automática
1. **Cloudflare Worker (`src/worker.js`)** guarda el catálogo en **Cloudflare KV** (`PARLANTES_DEALS_KV`) y lo actualiza automáticamente cada **2 horas** mediante un Cron Trigger, además de responder bajo demanda en `/api/deals?refresh=1` (con enfriamiento de 2 minutos para evitar abusos).
2. **GitHub Actions (`.github/workflows/update-deals.yml`)** ejecuta `scripts/fetch-deals.mjs` y `scripts/verify-deals.mjs` cada **4 horas** y publica cualquier cambio en `public/data/deals.json`, que el Worker usa en paralelo como respaldo si alguna fuente limita peticiones desde el borde.

## Fuentes utilizadas

- Slickdeals RSS (búsquedas específicas de parlantes Bluetooth, parlantes, barras de sonido y cupones de Amazon)
- DealNews RSS (categorías de Amazon *Portable Speakers* y *Speakers*)

> **Nota:** Para integrar en el futuro la **Amazon Creators API** oficial (o Keepa/SerpApi), basta con añadir un nuevo proveedor en `src/lib/deals-engine.mjs` y guardar las credenciales como secretos de Cloudflare Workers (`npx wrangler secret put ...`).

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
