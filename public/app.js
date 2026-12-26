const STORAGE_KEYS = {
  theme: 'parlantes_theme',
  currency: 'parlantes_currency',
  hnlRate: 'parlantes_hnl_rate',
  autoRefresh: 'parlantes_auto_refresh',
};

const POLL_INTERVAL_SECONDS = 60;
const NEW_BADGE_TTL_MS = 10 * 60 * 1000;

const CATEGORIES = [
  { slug: 'portatil', label: 'Bluetooth Portátil' },
  { slug: 'barra', label: 'Barras de Sonido' },
  { slug: 'hifi', label: 'Hi-Fi / Bookshelf' },
  { slug: 'subwoofer', label: 'Subwoofers' },
  { slug: 'escritorio', label: 'Estudio / PC' },
  { slug: 'inteligente', label: 'Inteligente / Wi-Fi' },
  { slug: 'fiesta', label: 'Fiesta / Exterior' },
  { slug: 'auto', label: 'Auto / Marino' },
];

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
      hifi: 'bookshelf speakers floorstanding speakers',
      subwoofer: 'powered subwoofer home audio',
      studio: 'bookshelf speakers computer speakers',
      smart: 'smart speaker echo',
      party: 'karaoke party bluetooth speaker',
      auto: 'car audio coaxial speakers',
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
    rateFactor: 20,
    keywords: {
      portable: 'bocina bluetooth',
      outdoor: 'bocina bluetooth exterior impermeable',
      soundbar: 'barra de sonido',
      hifi: 'bocinas estanteria hi-fi',
      subwoofer: 'subwoofer home theater',
      studio: 'bocinas escritorio monitor estudio',
      smart: 'bocina inteligente echo alexa',
      party: 'bocina fiesta karaoke bluetooth',
      auto: 'bocinas para auto coaxial',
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
    rateFactor: 0.95,
    keywords: {
      portable: 'altavoz bluetooth portatil',
      outdoor: 'altavoz bluetooth exterior impermeable',
      soundbar: 'barra de sonido',
      hifi: 'altavoces estanteria hi-fi',
      subwoofer: 'subwoofer activo',
      studio: 'altavoces pc monitor estudio',
      smart: 'altavoz inteligente echo alexa',
      party: 'altavoz fiesta karaoke',
      auto: 'altavoces coche coaxiales',
      all: 'altavoz bluetooth',
    },
  },
};

const PRIORITY_BRANDS = [
  'JBL',
  'Soundcore (Anker)',
  'Tribit',
  'Bose',
  'Sony',
  'Marshall',
  'Ultimate Ears',
  'W-King',
  'Klipsch',
  'Sonos',
  'Edifier',
  'LG',
  'Tronsmart',
  'EarFun',
];

const state = {
  deals: [],
  previousDealPrices: new Map(), // id -> price
  newDealIds: new Map(), // id -> expiresAtMs
  priceDrops: new Map(), // id -> deltaUsd
  updatedAt: null,
  lastFetchAtMs: 0,
  sources: [],
  isFetching: false,
  autoRefresh: localStorage.getItem(STORAGE_KEYS.autoRefresh) !== 'false',
  countdownSec: POLL_INTERVAL_SECONDS,
  timerId: null,
  search: '',
  category: 'all',
  brand: 'all',
  couponFilter: 'all', // 'all' | 'any' | 'code' | 'clip'
  minPrice: '',
  maxPrice: '',
  minDiscount: 0,
  attrs: {
    knownBrand: false,
    directAsin: false,
    freeShipping: false,
    prime: false,
    waterproof: false,
  },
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
  liveIndicator: document.getElementById('live-indicator'),
  liveStatusText: document.getElementById('live-status-text'),
  autoRefreshToggle: document.getElementById('auto-refresh-toggle'),
  autoRefreshLabel: document.getElementById('auto-refresh-label'),
  refreshBtn: document.getElementById('refresh-btn'),
  themeToggle: document.getElementById('theme-toggle'),
  metricCheapest: document.getElementById('metric-cheapest'),
  metricTotal: document.getElementById('metric-total'),
  metricCoupons: document.getElementById('metric-coupons'),
  metricCouponsBtn: document.getElementById('metric-coupons-btn'),
  liveSearchForm: document.getElementById('live-search-form'),
  searchInput: document.getElementById('search-input'),
  liveSearchBtn: document.getElementById('live-search-btn'),
  couponFilterSelect: document.getElementById('coupon-filter-select'),
  sortSelect: document.getElementById('sort-select'),
  currUsd: document.getElementById('curr-usd'),
  currHnl: document.getElementById('curr-hnl'),
  hnlRateBar: document.getElementById('hnl-rate-bar'),
  hnlRateInput: document.getElementById('hnl-rate-input'),
  advancedFiltersToggle: document.getElementById('advanced-filters-toggle'),
  advancedFiltersLabel: document.getElementById('advanced-filters-label'),
  advancedFiltersPanel: document.getElementById('advanced-filters-panel'),
  categoryChips: document.getElementById('category-chips'),
  brandChips: document.getElementById('brand-chips'),
  brandSelect: document.getElementById('brand-select'),
  minPriceInput: document.getElementById('min-price-input'),
  maxPriceInput: document.getElementById('max-price-input'),
  discountSelect: document.getElementById('discount-select'),
  priceChips: document.getElementById('price-chips'),
  attrButtons: document.querySelectorAll('.attr-chip'),
  activeFiltersBar: document.getElementById('active-filters-bar'),
  activePillsList: document.getElementById('active-pills-list'),
  clearAllFiltersBtn: document.getElementById('clear-all-filters-btn'),
  syncStatus: document.getElementById('sync-status'),
  resultsCount: document.getElementById('results-count'),
  dealsGrid: document.getElementById('deals-grid'),
  emptyState: document.getElementById('empty-state'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  footerSources: document.getElementById('footer-sources'),
  toast: document.getElementById('toast'),
  builderMarket: document.getElementById('builder-market'),
  builderCategory: document.getElementById('builder-category'),
  builderBrand: document.getElementById('builder-brand'),
  builderMinPrice: document.getElementById('builder-min-price'),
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
  }, 2900);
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
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }
}

function initFiltersPanelDefault() {
  const isDesktop = window.innerWidth >= 920;
  els.advancedFiltersPanel.hidden = !isDesktop;
  els.advancedFiltersToggle.setAttribute('aria-expanded', String(isDesktop));
}

function updateLiveIndicator() {
  els.autoRefreshToggle.classList.toggle('is-active', state.autoRefresh);
  els.autoRefreshToggle.setAttribute('aria-pressed', String(state.autoRefresh));
  els.autoRefreshLabel.textContent = state.autoRefresh ? 'Auto' : 'Pausado';

  els.liveIndicator.classList.toggle('is-paused', !state.autoRefresh && !state.isFetching);
  els.liveIndicator.classList.toggle('is-syncing', state.isFetching);

  if (state.isFetching) {
    els.liveStatusText.textContent = 'Sincronizando en vivo...';
    return;
  }

  if (!state.autoRefresh) {
    els.liveStatusText.textContent = 'Pausado';
    return;
  }

  els.liveStatusText.textContent = `En vivo · actualiza en ${state.countdownSec}s`;
}

function startLiveTicker() {
  if (state.timerId) clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    if (!state.autoRefresh || state.isFetching || document.hidden) return;
    state.countdownSec -= 1;
    if (state.countdownSec <= 0) {
      state.countdownSec = POLL_INTERVAL_SECONDS;
      loadDeals({ forceRefresh: false, isAutoPoll: true });
    }
    updateLiveIndicator();
  }, 1000);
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

function renderCategoryChips() {
  const counts = {};
  for (const cat of CATEGORIES) counts[cat.slug] = 0;
  for (const d of state.deals) {
    counts[d.category] = (counts[d.category] || 0) + 1;
  }

  const allChip = `
    <button type="button" class="chip ${state.category === 'all' ? 'is-active' : ''}" data-category="all" id="cat-all">
      <span>Todos</span>
      <span class="chip-count">(${state.deals.length})</span>
    </button>
  `;

  const catChips = CATEGORIES.map(
    (cat) => `
      <button type="button" class="chip ${state.category === cat.slug ? 'is-active' : ''}" data-category="${cat.slug}" id="cat-${cat.slug}">
        <span>${escapeHtml(cat.label)}</span>
        <span class="chip-count">(${counts[cat.slug] || 0})</span>
      </button>
    `
  ).join('');

  els.categoryChips.innerHTML = allChip + catChips;
}

function renderBrandChips(counts) {
  if (!els.brandChips) return;

  const chips = [
    `<button type="button" class="chip chip-brand ${state.brand === 'all' ? 'is-active' : ''}" data-brand="all" id="brand-chip-all">Todas</button>`,
  ];

  for (const brand of PRIORITY_BRANDS) {
    const count = counts[brand] || 0;
    if (count === 0) continue;
    const slug = brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    chips.push(
      `<button type="button" class="chip chip-brand ${state.brand === brand ? 'is-active' : ''}" data-brand="${escapeHtml(brand)}" id="brand-chip-${slug}"><span>${escapeHtml(brand)}</span><span class="chip-count">(${count})</span></button>`
    );
  }

  els.brandChips.innerHTML = chips.join('');
}

function renderBrandOptions() {
  const counts = {};
  for (const d of state.deals) {
    const b = d.brand || 'Otra marca';
    counts[b] = (counts[b] || 0) + 1;
  }

  const sortedBrands = Object.entries(counts).sort((a, b) => {
    if (a[0] === 'Otra marca') return 1;
    if (b[0] === 'Otra marca') return -1;
    return b[1] - a[1] || a[0].localeCompare(b[0]);
  });

  const currentBrand = state.brand;
  const options = [
    `<option value="all">Todas las marcas (${state.deals.length})</option>`,
    ...sortedBrands.map(
      ([brand, count]) =>
        `<option value="${escapeHtml(brand)}" ${brand === currentBrand ? 'selected' : ''}>${escapeHtml(brand)} (${count})</option>`
    ),
  ];

  els.brandSelect.innerHTML = options.join('');
  renderBrandChips(counts);
}

function renderMetrics() {
  const deals = state.deals;
  const cheapest = deals.length ? Math.min(...deals.map((d) => d.price)) : null;
  const couponCount = deals.filter((d) => d.coupon && d.coupon.hasCoupon).length;

  els.metricCheapest.textContent = cheapest !== null ? formatPrice(cheapest) : '—';
  els.metricTotal.textContent = String(deals.length);
  els.metricCoupons.textContent = String(couponCount);

  if (state.updatedAt) {
    els.syncStatus.textContent = `Actualizado: ${relativeTimeEs(state.updatedAt)}`;
  }

  if (state.sources && state.sources.length) {
    const okSources = state.sources.filter((s) => s.ok);
    els.footerSources.textContent = `${okSources.length}/${state.sources.length} fuentes en línea. Auto-actualización cada 60 s en vivo, cada 15 min en Cloudflare Workers y respaldo horario en GitHub Actions.`;
  }
}

function countAdvancedFilters() {
  let n = 0;
  if (state.brand !== 'all') n += 1;
  if (state.minPrice !== '' && Number(state.minPrice) > 0) n += 1;
  if (state.maxPrice !== '' && Number(state.maxPrice) > 0) n += 1;
  if (state.minDiscount > 0) n += 1;
  for (const val of Object.values(state.attrs)) {
    if (val) n += 1;
  }
  return n;
}

function renderActiveFiltersBar() {
  const advCount = countAdvancedFilters();
  els.advancedFiltersLabel.textContent = advCount > 0 ? `Filtros (${advCount})` : 'Filtros';
  els.advancedFiltersToggle.classList.toggle('has-active', advCount > 0);

  const pills = [];
  if (state.search.trim()) {
    pills.push({ key: 'search', label: `Búsqueda: "${state.search.trim()}"` });
  }
  if (state.category !== 'all') {
    const catObj = CATEGORIES.find((c) => c.slug === state.category);
    pills.push({ key: 'category', label: `Tipo: ${catObj ? catObj.label : state.category}` });
  }
  if (state.couponFilter !== 'all') {
    const map = {
      any: 'Cupón: Todos',
      code: 'Cupón: Solo código',
      clip: 'Cupón: En página',
    };
    pills.push({ key: 'couponFilter', label: map[state.couponFilter] || 'Cupón' });
  }
  if (state.brand !== 'all') {
    pills.push({ key: 'brand', label: `Marca: ${state.brand}` });
  }
  if (state.minPrice !== '' && Number(state.minPrice) > 0) {
    pills.push({ key: 'minPrice', label: `Mín: $${Number(state.minPrice)}` });
  }
  if (state.maxPrice !== '' && Number(state.maxPrice) > 0) {
    pills.push({ key: 'maxPrice', label: `Máx: $${Number(state.maxPrice)}` });
  }
  if (state.minDiscount > 0) {
    pills.push({ key: 'minDiscount', label: `Desc: ${state.minDiscount}%+` });
  }
  if (state.attrs.knownBrand) pills.push({ key: 'attr:knownBrand', label: 'Solo marcas reconocidas' });
  if (state.attrs.directAsin) pills.push({ key: 'attr:directAsin', label: 'Link directo ASIN' });
  if (state.attrs.freeShipping) pills.push({ key: 'attr:freeShipping', label: 'Envío gratis US' });
  if (state.attrs.prime) pills.push({ key: 'attr:prime', label: 'Prime' });
  if (state.attrs.waterproof) pills.push({ key: 'attr:waterproof', label: 'Impermeable / IPX' });

  if (pills.length === 0) {
    els.activeFiltersBar.hidden = true;
    els.activePillsList.innerHTML = '';
    return;
  }

  els.activeFiltersBar.hidden = false;
  els.activePillsList.innerHTML = pills
    .map(
      (p) =>
        `<button type="button" class="active-pill" data-remove-filter="${escapeHtml(p.key)}">${escapeHtml(p.label)} <span aria-hidden="true">×</span></button>`
    )
    .join('');
}

function getFilteredDeals() {
  const query = state.search.trim().toLowerCase();
  const minP = state.minPrice !== '' ? Number(state.minPrice) : 0;
  const maxP = state.maxPrice !== '' ? Number(state.maxPrice) : 0;

  let list = state.deals.filter((deal) => {
    if (state.category !== 'all' && deal.category !== state.category) return false;
    if (state.brand !== 'all' && deal.brand !== state.brand) return false;

    if (state.couponFilter === 'any' && !(deal.coupon && deal.coupon.hasCoupon)) return false;
    if (state.couponFilter === 'code' && deal.coupon?.type !== 'code') return false;
    if (state.couponFilter === 'clip' && deal.coupon?.type !== 'clip') return false;

    if (Number.isFinite(minP) && minP > 0 && deal.price < minP) return false;
    if (Number.isFinite(maxP) && maxP > 0 && deal.price > maxP) return false;

    if (state.minDiscount > 0 && (deal.discountPct || 0) < state.minDiscount) return false;

    if (state.attrs.knownBrand && deal.brand === 'Otra marca') return false;
    if (state.attrs.directAsin && !deal.hasDirectAsin) return false;
    if (state.attrs.freeShipping && !deal.freeShipping) return false;
    if (state.attrs.prime && !deal.prime) return false;
    if (state.attrs.waterproof && !deal.waterproof) return false;

    if (query) {
      const hay = `${deal.title} ${deal.brand} ${deal.categoryLabel} ${deal.coupon?.code || ''} ${deal.snippet || ''}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }

    return true;
  });

  list = [...list];
  if (state.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sort === 'discount-desc') {
    list.sort((a, b) => (b.discountPct || 0) - (a.discountPct || 0) || a.price - b.price);
  } else if (state.sort === 'savings-desc') {
    list.sort((a, b) => (b.savingsUsd || 0) - (a.savingsUsd || 0) || a.price - b.price);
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
  renderActiveFiltersBar();

  const list = getFilteredDeals();
  els.resultsCount.textContent =
    list.length === 1
      ? `1 parlante de ${state.deals.length}`
      : `${list.length} de ${state.deals.length} parlantes`;

  if (list.length === 0) {
    els.dealsGrid.innerHTML = '';
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  const now = Date.now();

  const html = list
    .map((deal, index) => {
      const rankText = index === 0 && state.sort === 'price-asc' ? '#1 Más barato' : `#${index + 1}`;
      const isTop = index < 3 && state.sort === 'price-asc';
      const hasCoupon = deal.coupon && deal.coupon.hasCoupon;
      const couponPillText = deal.coupon?.type === 'code' ? 'Cupón código' : 'Cupón en página';
      const isNew = (state.newDealIds.get(deal.id) || 0) > now;
      const dropDelta = state.priceDrops.get(deal.id) || 0;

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

      const dropHtml =
        dropDelta > 0
          ? `<span class="drop-badge">Bajó ${escapeHtml(formatPrice(dropDelta))}</span>`
          : '';

      const metaTags = [];
      if (deal.waterproof) metaTags.push('<span class="meta-tag">Impermeable</span>');
      if (deal.freeShipping) metaTags.push('<span class="meta-tag">Envío gratis US</span>');
      if (deal.prime) metaTags.push('<span class="meta-tag">Prime</span>');
      if (deal.liveSearch) metaTags.push('<span class="meta-tag">Búsqueda en vivo</span>');
      if (Array.isArray(deal.sources) && deal.sources.length) {
        metaTags.push(`<span class="meta-tag">${escapeHtml(deal.sources.join(' + '))}</span>`);
      }

      const linkKind = deal.hasDirectAsin ? 'Link directo ASIN' : 'Buscar modelo';

      return `
        <article class="deal-card">
          <div class="deal-media">
            <div class="badge-row">
              <div class="badge-left">
                <span class="rank-badge ${isTop ? 'is-top' : ''}">${escapeHtml(rankText)}</span>
                ${isNew ? '<span class="new-badge">Nuevo</span>' : ''}
              </div>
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
              ${dropHtml}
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

function syncPriceCeilingChips() {
  const maxVal = String(Number(state.maxPrice) || 0);
  const minEmpty = state.minPrice === '' || Number(state.minPrice) === 0;
  els.priceChips.querySelectorAll('.chip').forEach((chip) => {
    chip.classList.toggle('is-active', minEmpty && chip.dataset.max === maxVal);
  });
}

function syncAttrButtons() {
  els.attrButtons.forEach((btn) => {
    const key = btn.dataset.attr;
    const active = Boolean(state.attrs[key]);
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function removeSingleFilter(key) {
  if (key === 'search') {
    state.search = '';
    els.searchInput.value = '';
  } else if (key === 'category') {
    state.category = 'all';
    renderCategoryChips();
  } else if (key === 'couponFilter') {
    state.couponFilter = 'all';
    els.couponFilterSelect.value = 'all';
  } else if (key === 'brand') {
    state.brand = 'all';
    els.brandSelect.value = 'all';
    renderBrandOptions();
  } else if (key === 'minPrice') {
    state.minPrice = '';
    els.minPriceInput.value = '';
    syncPriceCeilingChips();
  } else if (key === 'maxPrice') {
    state.maxPrice = '';
    els.maxPriceInput.value = '';
    syncPriceCeilingChips();
  } else if (key === 'minDiscount') {
    state.minDiscount = 0;
    els.discountSelect.value = '0';
  } else if (key.startsWith('attr:')) {
    const attrKey = key.slice(5);
    if (attrKey in state.attrs) {
      state.attrs[attrKey] = false;
      syncAttrButtons();
    }
  }
  renderDeals();
}

function resetFilters() {
  state.search = '';
  state.category = 'all';
  state.brand = 'all';
  state.couponFilter = 'all';
  state.minPrice = '';
  state.maxPrice = '';
  state.minDiscount = 0;
  state.attrs = {
    knownBrand: false,
    directAsin: false,
    freeShipping: false,
    prime: false,
    waterproof: false,
  };
  state.sort = 'price-asc';

  els.searchInput.value = '';
  els.couponFilterSelect.value = 'all';
  els.sortSelect.value = 'price-asc';
  els.brandSelect.value = 'all';
  els.minPriceInput.value = '';
  els.maxPriceInput.value = '';
  els.discountSelect.value = '0';

  renderCategoryChips();
  renderBrandOptions();
  syncPriceCeilingChips();
  syncAttrButtons();
  renderDeals();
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

function updateAmazonBuilder() {
  const marketKey = els.builderMarket.value;
  const catKey = els.builderCategory.value;
  const selectedBrand = els.builderBrand ? els.builderBrand.value.trim() : '';
  const minUsd = Math.max(0, Number(els.builderMinPrice.value) || 0);
  const maxUsd = Math.max(minUsd + 1, Number(els.builderMaxPrice.value) || 60);
  const stars = els.builderStars.checked;
  const discount = els.builderDiscount.checked;
  const soldByAmz = els.builderSoldAmz.checked;

  const market = MARKET_CONFIG[marketKey] || MARKET_CONFIG.US;
  let keyword = market.keywords[catKey] || market.keywords.portable;

  const params = new URLSearchParams();
  const rhParts = [];

  if (selectedBrand) {
    if (marketKey === 'US') {
      rhParts.push(`p_89:${selectedBrand}`);
    } else {
      keyword = `${selectedBrand} ${keyword}`;
    }
  }

  params.set('k', keyword);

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

  els.builderStars.disabled = !market.starsHash;
  els.builderSoldAmz.disabled = !market.merchantId;
}

function mergeIncomingLiveDeals(incomingDeals, { markDiffs = false } = {}) {
  const isFirstLoad = state.previousDealPrices.size === 0;
  let newCount = 0;
  let dropCount = 0;
  const now = Date.now();

  if (markDiffs && !isFirstLoad) {
    for (const deal of incomingDeals) {
      const prevPrice = state.previousDealPrices.get(deal.id);
      if (prevPrice === undefined) {
        state.newDealIds.set(deal.id, now + NEW_BADGE_TTL_MS);
        newCount += 1;
      } else if (deal.price < prevPrice - 0.01) {
        state.priceDrops.set(deal.id, Math.round((prevPrice - deal.price) * 100) / 100);
        dropCount += 1;
      }
    }
  }

  for (const deal of incomingDeals) {
    state.previousDealPrices.set(deal.id, deal.price);
  }

  // Merge with any live-searched items already in memory so they aren't lost on auto-refresh
  const map = new Map();
  for (const d of incomingDeals) map.set(d.id, d);
  for (const existing of state.deals) {
    if (existing.liveSearch && !map.has(existing.id)) {
      map.set(existing.id, existing);
    }
  }
  state.deals = [...map.values()].sort((a, b) => a.price - b.price);

  return { newCount, dropCount };
}

async function loadDeals({ forceRefresh = false, isAutoPoll = false } = {}) {
  if (state.isFetching) return;
  state.isFetching = true;
  state.countdownSec = POLL_INTERVAL_SECONDS;
  updateLiveIndicator();

  if (forceRefresh) {
    els.refreshBtn.classList.add('is-loading');
    els.refreshBtn.disabled = true;
  }

  const endpoint = forceRefresh ? '/api/deals?live=1' : '/api/deals';

  try {
    let res = await fetch(endpoint, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      res = await fetch('./data/deals.json', { cache: 'no-store' });
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const incoming = Array.isArray(data?.deals) ? data.deals : [];
    const { newCount, dropCount } = mergeIncomingLiveDeals(incoming, {
      markDiffs: forceRefresh || isAutoPoll,
    });

    state.updatedAt = data?.updatedAt || new Date().toISOString();
    state.lastFetchAtMs = Date.now();
    state.sources = Array.isArray(data?.sources) ? data.sources : [];

    renderCategoryChips();
    renderBrandOptions();
    renderMetrics();
    renderDeals();

    if (forceRefresh) {
      if (data?.rateLimited) {
        showToast('Actualizado hace segundos. Vuelve a intentar en 20 s.');
      } else if (newCount > 0 || dropCount > 0) {
        showToast(
          `En vivo: +${newCount} nuevos${dropCount ? ` y ${dropCount} con baja de precio` : ''}`
        );
      } else {
        showToast(`Catálogo al día (${state.deals.length} parlantes en vivo)`);
      }
    } else if (isAutoPoll && (newCount > 0 || dropCount > 0)) {
      const parts = [];
      if (newCount > 0) parts.push(`+${newCount} ${newCount === 1 ? 'parlante nuevo' : 'parlantes nuevos'}`);
      if (dropCount > 0) parts.push(`${dropCount} ${dropCount === 1 ? 'bajada de precio' : 'bajadas de precio'}`);
      showToast(`En vivo: ${parts.join(' y ')}`);
    }
  } catch (err) {
    console.error('Error cargando ofertas:', err);
    if (state.deals.length === 0) {
      try {
        const fallbackRes = await fetch('./data/deals.json');
        if (fallbackRes.ok) {
          const fallbackData = await fallbackRes.json();
          mergeIncomingLiveDeals(Array.isArray(fallbackData?.deals) ? fallbackData.deals : []);
          state.updatedAt = fallbackData?.updatedAt || null;
          state.sources = Array.isArray(fallbackData?.sources) ? fallbackData.sources : [];
          renderCategoryChips();
          renderBrandOptions();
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
    }
  } finally {
    state.isFetching = false;
    els.refreshBtn.classList.remove('is-loading');
    els.refreshBtn.disabled = false;
    updateLiveIndicator();
  }
}

async function runLiveSearch(rawQuery) {
  const q = String(rawQuery || '').trim();
  if (q.length < 2) {
    showToast('Escribe al menos 2 letras para buscar en vivo');
    return;
  }

  state.search = q;
  els.liveSearchBtn.disabled = true;
  const origText = els.liveSearchBtn.textContent;
  els.liveSearchBtn.textContent = 'Buscando...';

  try {
    const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const found = Array.isArray(data?.deals) ? data.deals : [];

    if (found.length > 0) {
      const { newCount } = mergeIncomingLiveDeals(found, { markDiffs: true });
      renderCategoryChips();
      renderBrandOptions();
      renderMetrics();
      renderDeals();
      showToast(
        newCount > 0
          ? `En vivo: ${found.length} encontrados (+${newCount} agregados al catálogo)`
          : `En vivo: ${found.length} resultados ya están en tu lista`
      );
    } else {
      renderDeals();
      showToast(`No aparecieron ofertas extra en vivo para "${q}"`);
    }
  } catch (err) {
    console.error('Error en búsqueda en vivo:', err);
    renderDeals();
    showToast('Mostrando resultados del catálogo local');
  } finally {
    els.liveSearchBtn.disabled = false;
    els.liveSearchBtn.textContent = origText;
  }
}

function bindEvents() {
  els.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  els.autoRefreshToggle.addEventListener('click', () => {
    state.autoRefresh = !state.autoRefresh;
    localStorage.setItem(STORAGE_KEYS.autoRefresh, String(state.autoRefresh));
    if (state.autoRefresh) {
      state.countdownSec = POLL_INTERVAL_SECONDS;
    }
    updateLiveIndicator();
  });

  els.refreshBtn.addEventListener('click', () => {
    loadDeals({ forceRefresh: true });
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && state.autoRefresh && Date.now() - state.lastFetchAtMs >= 45000) {
      loadDeals({ forceRefresh: false, isAutoPoll: true });
    }
  });

  els.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderDeals();
  });

  els.liveSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runLiveSearch(els.searchInput.value);
  });

  els.couponFilterSelect.addEventListener('change', (e) => {
    state.couponFilter = e.target.value;
    renderDeals();
  });

  els.metricCouponsBtn.addEventListener('click', () => {
    state.couponFilter = 'any';
    els.couponFilterSelect.value = 'any';
    renderDeals();
    document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' });
  });

  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderDeals();
  });

  els.advancedFiltersToggle.addEventListener('click', () => {
    const isHidden = els.advancedFiltersPanel.hidden;
    els.advancedFiltersPanel.hidden = !isHidden;
    els.advancedFiltersToggle.setAttribute('aria-expanded', String(isHidden));
  });

  els.brandSelect.addEventListener('change', (e) => {
    state.brand = e.target.value;
    renderBrandOptions();
    renderDeals();
  });

  if (els.brandChips) {
    els.brandChips.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      state.brand = btn.dataset.brand || 'all';
      els.brandSelect.value = state.brand;
      renderBrandOptions();
      renderDeals();
    });
  }

  els.minPriceInput.addEventListener('input', (e) => {
    state.minPrice = e.target.value;
    syncPriceCeilingChips();
    renderDeals();
  });

  els.maxPriceInput.addEventListener('input', (e) => {
    state.maxPrice = e.target.value;
    syncPriceCeilingChips();
    renderDeals();
  });

  els.discountSelect.addEventListener('change', (e) => {
    state.minDiscount = Number(e.target.value) || 0;
    renderDeals();
  });

  els.priceChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const max = Number(btn.dataset.max) || 0;
    state.minPrice = '';
    els.minPriceInput.value = '';
    state.maxPrice = max > 0 ? String(max) : '';
    els.maxPriceInput.value = state.maxPrice;
    syncPriceCeilingChips();
    renderDeals();
  });

  els.attrButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.attr;
      if (!(key in state.attrs)) return;
      state.attrs[key] = !state.attrs[key];
      syncAttrButtons();
      renderDeals();
    });
  });

  els.categoryChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.category = btn.dataset.category || 'all';
    renderCategoryChips();
    renderDeals();
  });

  els.activePillsList.addEventListener('click', (e) => {
    const pill = e.target.closest('[data-remove-filter]');
    if (!pill) return;
    removeSingleFilter(pill.dataset.removeFilter);
  });

  els.clearAllFiltersBtn.addEventListener('click', resetFilters);
  els.resetFiltersBtn.addEventListener('click', resetFilters);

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

  els.dealsGrid.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy-code]');
    if (!copyBtn) return;
    copyCouponCode(copyBtn.dataset.copyCode, copyBtn);
  });

  [
    els.builderMarket,
    els.builderCategory,
    els.builderBrand,
    els.builderMinPrice,
    els.builderMaxPrice,
    els.builderStars,
    els.builderDiscount,
    els.builderSoldAmz,
  ].filter(Boolean).forEach((control) => {
    control.addEventListener('change', updateAmazonBuilder);
    control.addEventListener('input', updateAmazonBuilder);
  });
}

initTheme();
initFiltersPanelDefault();
updateCurrencyUI();
bindEvents();
updateAmazonBuilder();
startLiveTicker();
loadDeals();
