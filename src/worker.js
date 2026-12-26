import {
  fetchLiveDeals,
  searchLiveSpeakerDeals,
  mergeDeals,
  buildPayload,
} from './lib/deals-engine.mjs';

const KV_KEY = 'deals:v1';
const REFRESH_LOCK_KEY = 'deals:last_manual_refresh';
const FRESH_MS = 2 * 60 * 1000; // 2 minutos
const STALE_SW_MS = 10 * 60 * 1000; // 2-10 min: respuesta instantánea + revalidación en segundo plano
const MANUAL_COOLDOWN_MS = 20 * 1000; // 20 segundos
const MAX_KV_CARRYOVER_MS = 7 * 24 * 60 * 60 * 1000; // 7 días
const KV_TTL_SECONDS = 7 * 24 * 60 * 60;
const SEARCH_CACHE_TTL_SECONDS = 5 * 60;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate',
};

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

async function fetchGithubSnapshot(env) {
  const url = env.GITHUB_SNAPSHOT_URL;
  if (!url) return { deals: [], ok: false };
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'ParlantesAmazonWorker/1.0' },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return { deals: [], ok: false, status: res.status };
    const data = await res.json();
    return {
      deals: Array.isArray(data?.deals) ? data.deals : [],
      ok: true,
      status: res.status,
      updatedAt: data?.updatedAt || null,
    };
  } catch (err) {
    return { deals: [], ok: false, error: err?.message || 'Snapshot error' };
  }
}

async function loadBundledFallback(env, request) {
  if (!env.ASSETS || !request) return [];
  try {
    const assetUrl = new URL('/data/deals.json', request.url);
    const res = await env.ASSETS.fetch(new Request(assetUrl.toString()));
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.deals) ? data.deals : [];
  } catch {
    return [];
  }
}

async function refreshPayload(env, request, previousKvPayload = null) {
  const [livePayload, ghSnap] = await Promise.all([
    fetchLiveDeals({ timeoutMs: 8000 }),
    fetchGithubSnapshot(env),
  ]);

  const cutoff = Date.now() - MAX_KV_CARRYOVER_MS;
  const previousDeals = Array.isArray(previousKvPayload?.deals)
    ? previousKvPayload.deals.filter((d) => {
        const ts = Date.parse(d.publishedAt || '');
        return Number.isFinite(ts) && ts >= cutoff;
      })
    : [];

  let merged = mergeDeals(livePayload.deals, [...ghSnap.deals, ...previousDeals]);

  if (merged.length === 0) {
    const bundled = await loadBundledFallback(env, request);
    merged = mergeDeals(bundled, []);
  }

  const sources = [
    ...livePayload.sources,
    {
      id: 'github_snapshot',
      label: 'Respaldo GitHub',
      ok: ghSnap.ok,
      status: ghSnap.status || 0,
      itemsParsed: ghSnap.deals.length,
      itemsKept: ghSnap.deals.length,
      ms: 0,
    },
  ];

  const payload = buildPayload(merged, sources);

  if (env.DEALS_KV && payload.totalDeals > 0) {
    await env.DEALS_KV.put(KV_KEY, JSON.stringify(payload), {
      expirationTtl: KV_TTL_SECONDS,
    });
  }

  return payload;
}

async function readKvPayload(env) {
  if (!env.DEALS_KV) return null;
  try {
    return await env.DEALS_KV.get(KV_KEY, 'json');
  } catch {
    return null;
  }
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      const cached = await readKvPayload(env);
      const ageMs = cached?.updatedAt ? Date.now() - Date.parse(cached.updatedAt) : null;
      const ageSec = ageMs !== null ? Math.max(0, Math.round(ageMs / 1000)) : null;
      const cacheStatus =
        cached && ageMs !== null && ageMs < FRESH_MS
          ? 'HIT'
          : cached && ageMs !== null && ageMs < STALE_SW_MS
            ? 'STALE-REVALIDATING'
            : cached
              ? 'STALE'
              : 'EMPTY';

      return jsonResponse(
        {
          ok: true,
          updatedAt: cached?.updatedAt || null,
          ageSec,
          cacheStatus,
          totalDeals: cached?.totalDeals || 0,
          couponDeals: cached?.couponDeals || 0,
          directAsinDeals: cached?.directAsinDeals || 0,
          cheapestPrice: cached?.cheapestPrice ?? null,
          stats: cached?.stats || null,
          sources: cached?.sources || [],
        },
        200,
        NO_STORE_HEADERS
      );
    }

    if (url.pathname === '/api/search') {
      const rawQ = (url.searchParams.get('q') || '').trim();
      const normalizedQ = rawQ.toLowerCase().replace(/\s+/g, ' ').slice(0, 60);
      if (normalizedQ.length < 2) {
        return jsonResponse(
          { error: 'Escribe al menos 2 caracteres para buscar en vivo.', deals: [] },
          400,
          NO_STORE_HEADERS
        );
      }

      const searchKey = `search:${normalizedQ}`;
      if (env.DEALS_KV) {
        const cachedSearch = await env.DEALS_KV.get(searchKey, 'json');
        if (cachedSearch) {
          return jsonResponse(cachedSearch, 200, {
            ...NO_STORE_HEADERS,
            'X-Cache': 'SEARCH-HIT',
          });
        }
      }

      const result = await searchLiveSpeakerDeals(rawQ, { timeoutMs: 7000 });
      if (env.DEALS_KV) {
        ctx.waitUntil(
          env.DEALS_KV.put(searchKey, JSON.stringify(result), {
            expirationTtl: SEARCH_CACHE_TTL_SECONDS,
          })
        );
      }

      return jsonResponse(result, 200, {
        ...NO_STORE_HEADERS,
        'X-Cache': 'SEARCH-LIVE',
      });
    }

    if (url.pathname === '/api/deals') {
      const forceLive =
        url.searchParams.get('refresh') === '1' || url.searchParams.get('live') === '1';
      const cached = await readKvPayload(env);
      const ageMs = cached?.updatedAt ? Date.now() - Date.parse(cached.updatedAt) : Infinity;

      if (forceLive) {
        if (cached && env.DEALS_KV) {
          const lastManualRaw = await env.DEALS_KV.get(REFRESH_LOCK_KEY);
          const lastManualMs = lastManualRaw ? Number(lastManualRaw) : 0;
          if (Number.isFinite(lastManualMs) && Date.now() - lastManualMs < MANUAL_COOLDOWN_MS) {
            return jsonResponse(
              { ...cached, rateLimited: true },
              200,
              {
                ...NO_STORE_HEADERS,
                'X-Cache': 'COOLDOWN',
              }
            );
          }
          await env.DEALS_KV.put(REFRESH_LOCK_KEY, String(Date.now()), { expirationTtl: 120 });
        }

        const livePayload = await refreshPayload(env, request, cached);
        return jsonResponse(livePayload, 200, {
          ...NO_STORE_HEADERS,
          'X-Cache': 'LIVE',
        });
      }

      if (cached && cached.totalDeals > 0 && ageMs < FRESH_MS) {
        return jsonResponse(cached, 200, {
          ...NO_STORE_HEADERS,
          'X-Cache': 'HIT',
        });
      }

      if (cached && cached.totalDeals > 0 && ageMs < STALE_SW_MS) {
        ctx.waitUntil(refreshPayload(env, request, cached));
        return jsonResponse(cached, 200, {
          ...NO_STORE_HEADERS,
          'X-Cache': 'STALE-REVALIDATING',
        });
      }

      const freshPayload = await refreshPayload(env, request, cached);
      return jsonResponse(freshPayload, 200, {
        ...NO_STORE_HEADERS,
        'X-Cache': 'REFRESH',
      });
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      (async () => {
        const prev = await readKvPayload(env);
        await refreshPayload(env, null, prev);
      })()
    );
  },
};
