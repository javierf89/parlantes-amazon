import { fetchLiveDeals, mergeDeals, buildPayload } from './lib/deals-engine.mjs';

const KV_KEY = 'deals:v1';
const REFRESH_LOCK_KEY = 'deals:last_manual_refresh';
const CACHE_FRESH_MS = 30 * 60 * 1000; // 30 minutos
const MANUAL_COOLDOWN_MS = 2 * 60 * 1000; // 2 minutos
const MAX_KV_CARRYOVER_MS = 7 * 24 * 60 * 60 * 1000; // 7 días
const KV_TTL_SECONDS = 7 * 24 * 60 * 60;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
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
      const cacheStatus =
        cached && ageMs !== null && ageMs < CACHE_FRESH_MS ? 'HIT' : cached ? 'STALE' : 'EMPTY';

      return jsonResponse({
        ok: true,
        updatedAt: cached?.updatedAt || null,
        cacheStatus,
        totalDeals: cached?.totalDeals || 0,
        couponDeals: cached?.couponDeals || 0,
        directAsinDeals: cached?.directAsinDeals || 0,
        cheapestPrice: cached?.cheapestPrice ?? null,
        sources: cached?.sources || [],
      });
    }

    if (url.pathname === '/api/deals') {
      const forceRefresh = url.searchParams.get('refresh') === '1';
      const cached = await readKvPayload(env);
      const ageMs = cached?.updatedAt ? Date.now() - Date.parse(cached.updatedAt) : Infinity;

      if (!forceRefresh && cached && cached.totalDeals > 0 && ageMs < CACHE_FRESH_MS) {
        return jsonResponse(cached, 200, {
          'X-Cache': 'HIT',
          'Cache-Control': 'public, max-age=300',
        });
      }

      if (forceRefresh && cached && env.DEALS_KV) {
        const lastManualRaw = await env.DEALS_KV.get(REFRESH_LOCK_KEY);
        const lastManualMs = lastManualRaw ? Number(lastManualRaw) : 0;
        if (Number.isFinite(lastManualMs) && Date.now() - lastManualMs < MANUAL_COOLDOWN_MS) {
          return jsonResponse(
            { ...cached, rateLimited: true },
            200,
            {
              'X-Cache': 'COOLDOWN',
              'Cache-Control': 'public, max-age=60',
            }
          );
        }
        await env.DEALS_KV.put(REFRESH_LOCK_KEY, String(Date.now()), { expirationTtl: 600 });
      }

      const freshPayload = await refreshPayload(env, request, cached);
      return jsonResponse(freshPayload, 200, {
        'X-Cache': 'REFRESH',
        'Cache-Control': 'public, max-age=300',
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
