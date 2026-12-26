import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EXCLUDE_KEYWORDS } from '../src/lib/deals-engine.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = resolve(__dirname, '../public/data/deals.json');

async function main() {
  const raw = await readFile(DATA_PATH, 'utf8');
  const data = JSON.parse(raw);

  assert.ok(Array.isArray(data.deals), 'deals debe ser un arreglo');
  assert.ok(data.deals.length >= 60, `Se esperaban >= 60 parlantes, se obtuvieron ${data.deals.length}`);

  let directAsinCount = 0;
  let couponCount = 0;
  const categoriesSeen = new Set();
  const brandCounts = new Map();

  for (let i = 0; i < data.deals.length; i += 1) {
    const deal = data.deals[i];

    assert.ok(typeof deal.title === 'string' && deal.title.trim().length > 0, `deal[${i}] sin título`);
    assert.ok(typeof deal.price === 'number' && deal.price > 0, `deal[${i}] precio inválido: ${deal.price}`);
    assert.ok(
      typeof deal.amazonUrl === 'string' && deal.amazonUrl.startsWith('https://'),
      `deal[${i}] amazonUrl inválida: ${deal.amazonUrl}`
    );
    assert.ok(
      typeof deal.dealUrl === 'string' && deal.dealUrl.startsWith('https://'),
      `deal[${i}] dealUrl inválida: ${deal.dealUrl}`
    );
    assert.ok(
      typeof deal.waterproof === 'boolean',
      `deal[${i}] campo waterproof debe ser booleano`
    );
    assert.ok(
      typeof deal.isKnownBrand === 'boolean',
      `deal[${i}] campo isKnownBrand debe ser booleano`
    );
    assert.ok(
      typeof deal.savingsUsd === 'number' && deal.savingsUsd >= 0,
      `deal[${i}] campo savingsUsd inválido: ${deal.savingsUsd}`
    );

    if (i > 0) {
      const prev = data.deals[i - 1];
      assert.ok(
        prev.price <= deal.price,
        `Orden de precio roto: ${prev.price} (${prev.title}) > ${deal.price} (${deal.title})`
      );
    }

    const lowerTitle = deal.title.toLowerCase();
    for (const bad of EXCLUDE_KEYWORDS) {
      if (bad === 'amplifier') {
        if (lowerTitle.includes('amplifier') && !/\bwith\s+speakers?\b|\bw\/\s*speakers?\b/i.test(lowerTitle)) {
          assert.fail(`deal[${i}] coincide con exclusión "${bad}": ${deal.title}`);
        }
        continue;
      }
      assert.ok(!lowerTitle.includes(bad), `deal[${i}] coincide con exclusión "${bad}": ${deal.title}`);
    }

    if (deal.coupon?.type === 'code') {
      assert.match(
        deal.coupon.code,
        /^[A-Z0-9]{5,18}$/,
        `deal[${i}] código de cupón inválido: ${deal.coupon.code}`
      );
    }

    categoriesSeen.add(deal.category);
    brandCounts.set(deal.brand, (brandCounts.get(deal.brand) || 0) + 1);
    if (deal.hasDirectAsin) directAsinCount += 1;
    if (deal.coupon?.hasCoupon) couponCount += 1;
  }

  assert.ok(
    categoriesSeen.size >= 6,
    `Se esperaban >= 6 categorías distintas, se obtuvieron ${categoriesSeen.size}: ${[...categoriesSeen].join(', ')}`
  );
  for (const requiredBrand of ['JBL', 'Soundcore (Anker)', 'Tribit']) {
    const count = brandCounts.get(requiredBrand) || 0;
    assert.ok(count >= 1, `Se esperaba al menos 1 parlante de la marca "${requiredBrand}"`);
  }
  assert.ok(directAsinCount >= 1, 'Se esperaba al menos 1 oferta con ASIN directo de Amazon');
  assert.ok(couponCount >= 1, 'Se esperaba al menos 1 oferta con cupón activo');

  console.log(
    `VERIFICADO OK: ${data.deals.length} parlantes | ${categoriesSeen.size} categorías | JBL=${brandCounts.get('JBL')}, Soundcore=${brandCounts.get('Soundcore (Anker)')}, Tribit=${brandCounts.get('Tribit')} | ${directAsinCount} ASIN directos | ${couponCount} cupones | Rango: $${data.deals[0].price.toFixed(2)} - $${data.deals[data.deals.length - 1].price.toFixed(2)}`
  );
}

main().catch((err) => {
  console.error('FALLO DE VERIFICACIÓN:', err.message || err);
  process.exit(1);
});
