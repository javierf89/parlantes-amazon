import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchLiveDeals, mergeDeals, buildPayload } from '../src/lib/deals-engine.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = resolve(__dirname, '../public/data/deals.json');
const MAX_CARRYOVER_AGE_MS = 14 * 24 * 60 * 60 * 1000;

async function readExistingDeals() {
  try {
    const raw = await readFile(OUTPUT_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.deals)) {
      return parsed.deals;
    }
    return [];
  } catch {
    return [];
  }
}

async function main() {
  const existingDeals = await readExistingDeals();
  const livePayload = await fetchLiveDeals({ timeoutMs: 10000 });

  const anySourceFailed = livePayload.sources.some((s) => !s.ok);
  let finalDeals = livePayload.deals;

  if (anySourceFailed || livePayload.deals.length < 10) {
    const cutoff = Date.now() - MAX_CARRYOVER_AGE_MS;
    const freshExisting = existingDeals.filter((d) => {
      const ts = Date.parse(d.publishedAt || '');
      return Number.isFinite(ts) && ts >= cutoff;
    });
    finalDeals = mergeDeals(livePayload.deals, freshExisting);
  }

  if (finalDeals.length === 0) {
    console.error('Error: no se obtuvieron ofertas válidas de parlantes de Amazon.');
    console.error(JSON.stringify(livePayload.sources, null, 2));
    process.exit(1);
  }

  const payload = buildPayload(finalDeals, livePayload.sources);
  await mkdir(dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');

  console.log(
    `OK: ${payload.totalDeals} parlantes guardados (${payload.couponDeals} con cupón, ${payload.directAsinDeals} con ASIN directo, más barato: $${payload.cheapestPrice?.toFixed(2)})`
  );
  for (const s of payload.sources) {
    const statusLabel = s.ok ? `OK ${s.status}` : `FAIL ${s.status || s.error}`;
    console.log(`  - ${s.label}: ${statusLabel} (${s.itemsKept}/${s.itemsParsed} en ${s.ms}ms)`);
  }
}

main().catch((err) => {
  console.error('Error fatal en fetch-deals.mjs:', err);
  process.exit(1);
});
