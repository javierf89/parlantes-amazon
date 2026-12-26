const STORAGE_KEYS = {
  theme: 'parlantes_theme',
  currency: 'parlantes_currency',
  hnlRate: 'parlantes_hnl_rate',
};

const MARKET_CONFIG = {
  US: {
    host: 'www.amazon.com',
    couponsUrl: 'https://www.amazon.com/coupons',
    portableNode: '7073956011',
    outdoorNode: '12097477011',
    starsHash: 'p_72:2661618011',
    merchantId: 'ATVPDKIKX0DER',
    multiplier: 100,
    rateFactor: 1,
    keywords: {
      portable: 'bluetooth speaker',
      outdoor: 'outdoor bluetooth speaker',
      soundbar: 'soundbar',
      studio: 'bookshelf speakers computer speakers',
      smart: 'smart speaker echo',
      all: 'speaker bluetooth',
    },
  },
  MX: {
    host: 'www.amazon.com.mx',
    couponsUrl: 'https://www.amazon.com.mx/coupons',
    portableNode: null,
    outdoorNode: null,
    starsHash: null,
    merchantId: null,
    multiplier: 100,
    rateFactor: 20, // USD -> MXN aproximado para el rango de filtro
    keywords: {
      portable: 'bocina bluetooth',
      outdoor: 'bocina bluetooth exterior impermeable',
      soundbar: 'barra de sonido',
      studio: 'bocinas escritorio monitor estudio',
      smart: 'bocina inteligente echo alexa',
      all: 'bocina parlante bluetooth',
    },
  },
  ES: {
    host: 'www.amazon.es',
    couponsUrl: 'https://www.amazon.es/coupons',
    portableNode: null,
    outdoorNode: null,
    starsHash: null,
    merchantId: null,
    multiplier: 100,
    rateFactor: 0.95, // USD -> EUR aproximado para el rango de filtro
    keywords: {
      portable: 'altavoz bluetooth portatil',
      outdoor: 'altavoz bluetooth exterior impermeable',
      soundbar: 'barra de sonido',
      studio: 'altavoces pc monitor estudio',
      smart: 'altavoz inteligente echo alexa',
      all: 'altavoz bluetooth',
    },
  },
};

const state = {
  deals: [],
  updatedAt: null,
  sources: [],
  search: '',
  category: 'all',
  couponOnly: false,
  maxPrice: 0,
  sort: 'price-asc',
  currency: localStorage.getItem(STORAGE_KEYS.currency) || 'USD',
  hnlRate: Number(localStorage.getItem(STORAGE_KEYS.hnlRate)) || 25.5,
  toastTimer: null,
};

const FALLBACK_SPEAKER_SVG = `
  <svg class="deal-media-fallback" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="14" y="6" width="36" height="52" rx="8"/>
    <circle cx="32" cy="20" r="5"/>
    <circle cx="32" cy="41" r="11"/>
    <circle cx="32" cy="41" r="3.5"/>
  </svg>
`;

const els = {
  syncStatus: document.getElementById('sync-status'),
  refreshBtn: document.getElementById('refresh-btn'),
  themeToggle: document.getElementById('theme-toggle'),
  metricCheapest: document.getElementById('metric-cheapest'),
  metricTotal: document.getElementById('metric-total'),
  metricCoupons: document.getElementById('metric-coupons'),
  metricCouponsBtn: document.getElementById('metric-coupons-btn'),
  searchInput: document.getElementById('search-input'),
  couponToggle: document.getElementById('coupon-only-toggle'),
  sortSelect: document.getElementById('sort-select'),
  currUsd: document.getElementById('curr-usd'),
  currHnl: document.getElementById('curr-hnl'),
  hnlRateBar: document.getElementById('hnl-rate-bar'),
  hnlRateInput: document.getElementById('hnl-rate-input'),
  categoryChips: document.getElementById('category-chips'),
  priceChips: document.getElementById('price-chips'),
  resultsCount: document.getElementById('results-count'),
  dealsGrid: document.getElementById('deals-grid'),
  emptyState: document.getElementById('empty-state'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  footerSources: document.getElementById('footer-sources'),
  toast: document.getElementById('toast'),
  builderMarket: document.getElementById('builder-market'),
  builderCategory: document.getElementById('builder-category'),
  builderMaxPrice: document.getElementById('builder-max-price'),
  builderStars: document.getElementById('builder-stars'),
  builderDiscount: document.getElementById('builder-discount'),
  builderSoldAmz: document.getElementById('builder-sold-amz'),
  builderUrlPreview: document.getElementById('builder-url-preview'),
  builderOpenSearch: document.getElementById('builder-open-search'),
  builderOpenCoupons: document.getElementById('builder-open-coupons'),
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.hidden = false;
  if (state.toastTimer) clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2400);
}

function formatPrice(usdAmount) {
  if (typeof usdAmount !== 'number' || !Number.isFinite(usdAmount)) return '—';
  if (state.currency === 'HNL') {
    const hnl = usdAmount * state.hnlRate;
    return `L ${hnl.toLocaleString('es-HN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  }
  return `$${usdAmount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function relativeTimeEs(isoString) {
  const ts = Date.parse(isoString || '');
  if (!Number.isFinite(ts)) return 'Reciente';
  const diffSec = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Hace un momento';
  const diffMin = Math.round(diffSec / 60);
  if (diffMin < 60) return `Hace ${diffMin} min`;
  const diffHrs = Math.round(diffMin / 60);
  if (diffHrs < 24) return `Hace ${diffHrs} h`;
  const diffDays = Math.round(diffHrs / 24);
  return `Hace ${diffDays} ${diffDays === 1 ? 'día' : 'días'}`;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }
}

function updateCurrencyUI() {
  const isHnl = state.currency === 'HNL';
  els.currUsd.classList.toggle('is-active', !isHnl);
  els.currUsd.setAttribute('aria-pressed', String(!isHnl));
  els.currHnl.classList.toggle('is-active', isHnl);
  els.currHnl.setAttribute('aria-pressed', String(isHnl));
  els.hnlRateBar.hidden = !isHnl;
  els.hnlRateInput.value = state.hnlRate.toFixed(2);
  renderMetrics();
  renderDeals();
}

function renderMetrics() {
  const deals = state.deals;
  const cheapest = deals.length ? deals[0].price : null;
  const couponCount = deals.filter((d) => d.coupon && d.coupon.hasCoupon).length;

  els.metricCheapest.textContent = cheapest !== null ? formatPrice(cheapest) : '—';
  els.metricTotal.textContent = String(deals.length);
  els.metricCoupons.textContent = String(couponCount);

  if (state.updatedAt) {
    els.syncStatus.textContent = `Actualizado: ${relativeTimeEs(state.updatedAt)}`;
  }

  if (state.sources && state.sources.length) {
    const okCount = state.sources.filter((s) => s.ok).length;
    els.footerSources.textContent = `${okCount}/${state.sources.length} fuentes en línea (${state.sources
      .filter((s) => s.ok)
      .map((s) => s.label)
      .join(', ')}). Sincronización automática en Cloudflare Workers y GitHub Actions.`;
  }
}

function getFilteredDeals() {
  const query = state.search.trim().toLowerCase();

  let list = state.deals.filter((deal) => {
    if (state.category !== 'all' && deal.category !== state.category) return false;
    if (state.couponOnly && !(deal.coupon && deal.coupon.hasCoupon)) return false;
    if (state.maxPrice > 0 && deal.price > state.maxPrice) return false;
    if (query) {
      const hay = `${deal.title} ${deal.brand} ${deal.categoryLabel} ${deal.coupon?.code || ''} ${deal.snippet || ''}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  list = [...list];
  if (state.sort === 'discount-desc') {
    list.sort((a, b) => (b.discountPct || 0) - (a.discountPct || 0) || a.price - b.price);
  } else if (state.sort === 'coupons-first') {
    const rank = (c) => (!c?.hasCoupon ? 0 : c.type === 'code' ? 2 : 1);
    list.sort((a, b) => rank(b.coupon) - rank(a.coupon) || a.price - b.price);
  } else if (state.sort === 'newest') {
    list.sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0));
  } else {
    list.sort((a, b) => a.price - b.price);
  }

  return list;
}

function renderCouponBlock(deal) {
  const c = deal.coupon;
  if (!c || !c.hasCoupon) return '';

  if (c.type === 'code' && c.code) {
    return `
      <div class="coupon-box">
        <div class="coupon-box-header">
          <span class="coupon-box-label">${escapeHtml(c.label || 'Código promocional')}</span>
        </div>
        <div class="coupon-code-row">
          <code class="coupon-code">${escapeHtml(c.code)}</code>
          <button type="button" class="copy-code-btn" data-copy-code="${escapeHtml(c.code)}">
            Copiar código
          </button>
        </div>
        <p class="coupon-instruction">Pégalo al finalizar tu compra en Amazon.</p>
      </div>
    `;
  }

  return `
    <div class="coupon-box">
      <div class="coupon-box-header">
        <span class="coupon-box-label">${escapeHtml(c.label || 'Cupón disponible')}</span>
      </div>
      <p class="coupon-instruction">Activa la casilla del cupón en la página de Amazon.</p>
    </div>
  `;
}

function renderDeals() {
  const list = getFilteredDeals();
  els.resultsCount.textContent =
    list.length === 1 ? '1 parlante encontrado' : `${list.length} parlantes encontrados`;

  if (list.length === 0) {
    els.dealsGrid.innerHTML = '';
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;

  const html = list
    .map((deal, index) => {
      const rankText = index === 0 && state.sort === 'price-asc' ? '#1 Más barato' : `#${index + 1}`;
      const isTop = index < 3 && state.sort === 'price-asc';
      const hasCoupon = deal.coupon && deal.coupon.hasCoupon;
      const couponPillText =
        deal.coupon?.type === 'code' ? 'Cupón código' : 'Cupón en página';

      const mediaHtml = deal.image
        ? `<img src="${escapeHtml(deal.image)}" alt="${escapeHtml(deal.title)}" loading="lazy" referrerpolicy="no-referrer">`
        : FALLBACK_SPEAKER_SVG;

      const originalHtml =
        typeof deal.originalPrice === 'number' && deal.originalPrice > deal.price
          ? `<span class="price-original">${escapeHtml(formatPrice(deal.originalPrice))}</span>`
          : '';

      const discountHtml =
        typeof deal.discountPct === 'number' && deal.discountPct >= 5
          ? `<span class="discount-badge">-${deal.discountPct}%</span>`
          : '';

      const metaTags = [];
      if (deal.freeShipping) metaTags.push('<span class="meta-tag">Envío gratis US</span>');
      if (deal.prime) metaTags.push('<span class="meta-tag">Prime</span>');
      if (Array.isArray(deal.sources) && deal.sources.length) {
        metaTags.push(`<span class="meta-tag">${escapeHtml(deal.sources.join(' + '))}</span>`);
      }

      const linkKind = deal.hasDirectAsin ? 'Link directo ASIN' : 'Buscar modelo';

      return `
        <article class="deal-card">
          <div class="deal-media">
            <div class="badge-row">
              <span class="rank-badge ${isTop ? 'is-top' : ''}">${escapeHtml(rankText)}</span>
              ${hasCoupon ? `<span class="coupon-pill">${escapeHtml(couponPillText)}</span>` : ''}
            </div>
            ${mediaHtml}
          </div>

          <div class="deal-body">
            <div class="deal-eyebrow">
              <span class="deal-brand-cat">${escapeHtml(deal.brand)} · ${escapeHtml(deal.categoryLabel)}</span>
              <span>${escapeHtml(relativeTimeEs(deal.publishedAt))}</span>
            </div>

            <h3 class="deal-title" title="${escapeHtml(deal.title)}">${escapeHtml(deal.title)}</h3>

            <div class="price-row">
              <span class="price-current">${escapeHtml(formatPrice(deal.price))}</span>
              ${originalHtml}
              ${discountHtml}
            </div>

            ${renderCouponBlock(deal)}

            ${metaTags.length ? `<div class="deal-meta-tags">${metaTags.join('')}</div>` : ''}

            <div class="deal-actions">
              <a class="btn btn-primary" href="${escapeHtml(deal.amazonUrl)}" target="_blank" rel="noopener noreferrer">
                Ver en Amazon ↗
              </a>
              <div class="deal-sublinks">
                <a href="${escapeHtml(deal.dealUrl)}" target="_blank" rel="noopener noreferrer">Ver detalle / cupón ↗</a>
                <span class="link-kind">${escapeHtml(linkKind)}</span>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  els.dealsGrid.innerHTML = html;

  // Replace broken external images with crisp inline speaker SVG fallback
  els.dealsGrid.querySelectorAll('.deal-media img').forEach((img) => {
    img.addEventListener(
      'error',
      () => {
        img.outerHTML = FALLBACK_SPEAKER_SVG;
      },
      { once: true }
    );
  });
}

async function copyCouponCode(code, button) {
  try {
    await navigator.clipboard.writeText(code);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = code;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
  }

  const prev = button.textContent;
  button.textContent = '¡Copiado!';
  showToast(`Código ${code} copiado al portapapeles`);
  setTimeout(() => {
    button.textContent = prev;
  }, 1800);
}

function updateCouponToggleUI() {
  els.couponToggle.classList.toggle('is-active', state.couponOnly);
  els.couponToggle.setAttribute('aria-pressed', String(state.couponOnly));
}

function resetFilters() {
  state.search = '';
  state.category = 'all';
  state.couponOnly = false;
  state.maxPrice = 0;
  state.sort = 'price-asc';

  els.searchInput.value = '';
  els.sortSelect.value = 'price-asc';
  updateCouponToggleUI();

  els.categoryChips.querySelectorAll('.chip').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.category === 'all');
  });
  els.priceChips.querySelectorAll('.chip').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.max === '0');
  });

  renderDeals();
}

function updateAmazonBuilder() {
  const marketKey = els.builderMarket.value;
  const catKey = els.builderCategory.value;
  const maxUsd = Number(els.builderMaxPrice.value) || 25;
  const minUsd = 10; // Evita cables y fundas baratas
  const stars = els.builderStars.checked;
  const discount = els.builderDiscount.checked;
  const soldByAmz = els.builderSoldAmz.checked;

  const market = MARKET_CONFIG[marketKey] || MARKET_CONFIG.US;
  const keyword = market.keywords[catKey] || market.keywords.portable;

  const params = new URLSearchParams();
  params.set('k', keyword);

  const rhParts = [];
  if (catKey === 'portable' && market.portableNode) {
    rhParts.push(`n:${market.portableNode}`);
  } else if (catKey === 'outdoor' && market.outdoorNode) {
    rhParts.push(`n:${market.outdoorNode}`);
  } else {
    params.set('i', 'electronics');
  }

  const minCents = Math.round(minUsd * market.rateFactor * market.multiplier);
  const maxCents = Math.round(maxUsd * market.rateFactor * market.multiplier);
  rhParts.push(`p_36:${minCents}-${maxCents}`);

  if (stars && market.starsHash) {
    rhParts.push(market.starsHash);
  }

  if (rhParts.length) {
    params.set('rh', rhParts.join(','));
  }

  if (discount) {
    params.set('pct-off', '20-');
  }

  if (soldByAmz && market.merchantId) {
    params.set('emi', market.merchantId);
  }

  params.set('s', 'price-asc-rank');

  const searchUrl = `https://${market.host}/s?${params.toString()}`;
  els.builderUrlPreview.textContent = searchUrl;
  els.builderOpenSearch.href = searchUrl;
  els.builderOpenCoupons.href = market.couponsUrl;

  // Disable US-only checkboxes gracefully when another marketplace is selected
  els.builderStars.disabled = !market.starsHash;
  els.builderSoldAmz.disabled = !market.merchantId;
}

async function loadDeals({ forceRefresh = false } = {}) {
  const endpoint = forceRefresh ? '/api/deals?refresh=1' : '/api/deals';
  if (forceRefresh) {
    els.refreshBtn.classList.add('is-loading');
    els.refreshBtn.disabled = true;
  }

  try {
    let res = await fetch(endpoint, { headers: { Accept: 'application/json' } });
    if (!res.ok) {
      res = await fetch('./data/deals.json', { headers: { Accept: 'application/json' } });
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    state.deals = Array.isArray(data?.deals) ? data.deals : [];
    state.updatedAt = data?.updatedAt || new Date().toISOString();
    state.sources = Array.isArray(data?.sources) ? data.sources : [];

    renderMetrics();
    renderDeals();

    if (forceRefresh) {
      if (data?.rateLimited) {
        showToast('Ya se actualizó hace poco. Intenta en 2 minutos.');
      } else {
        showToast(`Lista actualizada (${state.deals.length} parlantes)`);
      }
    }
  } catch (err) {
    console.error('Error cargando ofertas:', err);
    try {
      const fallbackRes = await fetch('./data/deals.json');
      if (fallbackRes.ok) {
        const fallbackData = await fallbackRes.json();
        state.deals = Array.isArray(fallbackData?.deals) ? fallbackData.deals : [];
        state.updatedAt = fallbackData?.updatedAt || null;
        state.sources = Array.isArray(fallbackData?.sources) ? fallbackData.sources : [];
        renderMetrics();
        renderDeals();
        return;
      }
    } catch {
      // ignore fallback error
    }
    els.syncStatus.textContent = 'Sin conexión con API';
    els.dealsGrid.innerHTML = '';
    els.emptyState.hidden = false;
  } finally {
    els.refreshBtn.classList.remove('is-loading');
    els.refreshBtn.disabled = false;
  }
}

function bindEvents() {
  els.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  els.refreshBtn.addEventListener('click', () => {
    loadDeals({ forceRefresh: true });
  });

  els.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderDeals();
  });

  els.couponToggle.addEventListener('click', () => {
    state.couponOnly = !state.couponOnly;
    updateCouponToggleUI();
    renderDeals();
  });

  els.metricCouponsBtn.addEventListener('click', () => {
    state.couponOnly = true;
    updateCouponToggleUI();
    renderDeals();
    document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' });
  });

  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderDeals();
  });

  els.currUsd.addEventListener('click', () => {
    state.currency = 'USD';
    localStorage.setItem(STORAGE_KEYS.currency, 'USD');
    updateCurrencyUI();
  });

  els.currHnl.addEventListener('click', () => {
    state.currency = 'HNL';
    localStorage.setItem(STORAGE_KEYS.currency, 'HNL');
    updateCurrencyUI();
  });

  els.hnlRateInput.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    if (Number.isFinite(val) && val >= 10 && val <= 60) {
      state.hnlRate = val;
      localStorage.setItem(STORAGE_KEYS.hnlRate, String(val));
      renderMetrics();
      renderDeals();
    }
  });

  els.categoryChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.category = btn.dataset.category || 'all';
    els.categoryChips.querySelectorAll('.chip').forEach((c) => c.classList.toggle('is-active', c === btn));
    renderDeals();
  });

  els.priceChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.maxPrice = Number(btn.dataset.max) || 0;
    els.priceChips.querySelectorAll('.chip').forEach((c) => c.classList.toggle('is-active', c === btn));
    renderDeals();
  });

  els.dealsGrid.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy-code]');
    if (!copyBtn) return;
    copyCouponCode(copyBtn.dataset.copyCode, copyBtn);
  });

  els.resetFiltersBtn.addEventListener('click', resetFilters);

  [
    els.builderMarket,
    els.builderCategory,
    els.builderMaxPrice,
    els.builderStars,
    els.builderDiscount,
    els.builderSoldAmz,
  ].forEach((control) => {
    control.addEventListener('change', updateAmazonBuilder);
  });
}

initTheme();
updateCurrencyUI();
bindEvents();
updateAmazonBuilder();
loadDeals();
