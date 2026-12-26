/**
 * Shared zero-dependency Amazon speaker deals & coupons engine.
 * Compatible with both Node.js 20+ (GitHub Actions) and Cloudflare Workers (V8 runtime).
 */

export const USER_AGENT =
  'ParlantesAmazonBot/1.0 (+https://github.com/javierf89/parlantes-amazon)';

export const CATEGORIES = [
  { slug: 'portatil', label: 'Bluetooth Portátil' },
  { slug: 'barra', label: 'Barras de Sonido' },
  { slug: 'hifi', label: 'Hi-Fi / Bookshelf' },
  { slug: 'subwoofer', label: 'Subwoofers' },
  { slug: 'escritorio', label: 'Estudio / PC' },
  { slug: 'inteligente', label: 'Inteligente / Wi-Fi' },
  { slug: 'fiesta', label: 'Fiesta / Exterior' },
  { slug: 'auto', label: 'Auto / Marino' },
];

export const SLICKDEALS_FEEDS = [
  {
    id: 'slickdeals_bt',
    label: 'Slickdeals Bluetooth',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=bluetooth+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_portable',
    label: 'Slickdeals Portátiles',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=portable+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_speaker',
    label: 'Slickdeals Parlantes',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_soundbar',
    label: 'Slickdeals Barras',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=soundbar&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_bookshelf',
    label: 'Slickdeals Bookshelf',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=bookshelf+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_computer',
    label: 'Slickdeals PC',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=computer+speakers&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_studio',
    label: 'Slickdeals Estudio',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=studio+monitor&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_subwoofer',
    label: 'Slickdeals Subwoofers',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=subwoofer&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_smart',
    label: 'Slickdeals Echo',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=echo+dot&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_sonos',
    label: 'Slickdeals Sonos',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=sonos&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_party',
    label: 'Slickdeals Fiesta/Karaoke',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=karaoke+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_car',
    label: 'Slickdeals Auto/Marino',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=car+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_coupon',
    label: 'Slickdeals Cupones',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=bluetooth+speaker+coupon&searcharea=deals&searchin=first&isUserSearch=1',
  },
  {
    id: 'slickdeals_jbl',
    label: 'Slickdeals JBL',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=jbl+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_soundcore',
    label: 'Slickdeals Soundcore',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=soundcore+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_tribit',
    label: 'Slickdeals Tribit',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=tribit&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_sony',
    label: 'Slickdeals Sony',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=sony+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_marshall',
    label: 'Slickdeals Marshall',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=marshall+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_ue',
    label: 'Slickdeals Ultimate Ears',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=ultimate+ears&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_wking',
    label: 'Slickdeals W-King',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=w-king&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_tronsmart',
    label: 'Slickdeals Tronsmart',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=tronsmart&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'slickdeals_earfun',
    label: 'Slickdeals EarFun',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=earfun+speaker&searcharea=deals&searchin=title&isUserSearch=1',
  },
];

export const DEALNEWS_FEEDS = [
  {
    id: 'dealnews_portable',
    label: 'DealNews Portátiles',
    provider: 'dealnews',
    url: 'https://www.dealnews.com/s313/Amazon/c837/Electronics/Portable-Speakers/?rss=1',
  },
  {
    id: 'dealnews_speakers',
    label: 'DealNews Audio',
    provider: 'dealnews',
    url: 'https://www.dealnews.com/s313/Amazon/c147/Electronics/Audio-Components/Speakers/?rss=1',
  },
  {
    id: 'dealnews_hometheater',
    label: 'DealNews Home Theater',
    provider: 'dealnews',
    url: 'https://www.dealnews.com/s313/Amazon/c148/Electronics/Audio-Components/Home-Theater-Systems/?rss=1',
  },
];

export const MAX_DEAL_AGE_MS = 120 * 24 * 60 * 60 * 1000; // 120 días

export const INCLUDE_SPEAKER_KEYWORDS = [
  'speaker',
  'soundbar',
  'sound bar',
  'subwoofer',
  'boombox',
  'echo dot',
  'echo pop',
  'echo studio',
  'echo spot',
  'echo show',
  'homepod',
  'sonos',
  'studio monitor',
  'bookshelf',
  'floorstanding',
  'tower speaker',
  'center channel',
  'home theater',
  'stereo system',
  'marine speaker',
  'coaxial',
  'partybox',
  'soundlink',
  'soundcore',
  'xboom',
  'megaboom',
  'wonderboom',
  'epicboom',
  'miniroll',
  'ult field',
  'jbl flip',
  'jbl charge',
  'jbl clip',
  'jbl go',
  'jbl extreme',
  'jbl xtreme',
  'tribit',
  'stormbox',
  'xsound',
  'pocket go',
  'tronsmart',
  'earfun',
  'uboom',
  'w-king',
  'marshall',
  'emberton',
  'acton',
  'woburn',
  'kilburn',
  'stanmore',
  'karaoke machine',
  'bose tv',
  'klipsch',
  'polk audio',
  'edifier',
  'creative pebble',
  'logitech z',
  'kicker',
  'pioneer',
];

export const EXCLUDE_KEYWORDS = [
  'charging cable',
  'usb-c cable',
  'hdmi cable',
  'hdmi 2.1',
  'power cord',
  'replacement cord',
  'speaker wire',
  'audio cable',
  'aux cable',
  'rca cable',
  'optical cable',
  'wall mount',
  'ceiling mount',
  'floor stand',
  'speaker stand',
  'microphone stand',
  'boom arm',
  'carrying case',
  'travel case',
  'hard case',
  'silicone case',
  'protective cover',
  'replacement remote',
  'vibration plate',
  'air drum',
  'drum set',
  'carplay',
  'android auto',
  'laptop extender',
  'laptop',
  'galaxy book',
  'macbook',
  'chromebook',
  'notebook',
  'tablet',
  'gaming monitor',
  'ultragear',
  'oled',
  'projector',
  'vhs to digital',
  'hdmi matrix',
  'video recorder',
  'smartwatch',
  'intercom',
  'helmet',
  'over-ear',
  'over the ear',
  'on-ear',
  'gaming headset',
  'earphone',
  'earbud',
  'in-ear',
  'headphones',
  'headset',
  'sound card',
  'bluetooth adapter',
  'transmitter',
  'receiver only',
  'turntable',
  'cd player only',
  'mp3 player',
  'walkie talkie',
  'baby monitor',
  'amplifier',
];

const COUPON_STOPWORDS = new Set([
  'PRIME',
  'AMAZON',
  'CHECKOUT',
  'APPLY',
  'COUPON',
  'PROMO',
  'CLICK',
  'FREE',
  'SAVINGS',
  'ONLINE',
  'LIMITED',
  'ORDER',
  'ORDERS',
  'CODES',
  'OFFER',
  'EXTRA',
  'SELECT',
  'TODAY',
  'BELOW',
  'ABOVE',
  'PRICE',
  'TOTAL',
  'VALID',
  'ENTER',
  'USING',
]);

const KNOWN_BRANDS = [
  { name: 'Amazon Basics', patterns: [/\bamazon\s*basics\b/i] },
  { name: 'Amazon Echo', patterns: [/\becho\s+(?:dot|pop|studio|show|spot)\b/i] },
  { name: 'Apple HomePod', patterns: [/\bhomepod\b/i] },
  { name: 'JBL', patterns: [/\bjbl\b/i] },
  { name: 'Bose', patterns: [/\bbose\b/i] },
  { name: 'Soundcore (Anker)', patterns: [/\bsoundcore\b/i, /\banker\b/i] },
  { name: 'Sony', patterns: [/\bsony\b/i] },
  { name: 'LG', patterns: [/\blg\b/i, /\bxboom\b/i] },
  { name: 'Samsung', patterns: [/\bsamsung\b/i] },
  { name: 'Marshall', patterns: [/\bmarshall\b/i, /\bemberton\b/i, /\bacton\b/i, /\bwoburn\b/i, /\bkilburn\b/i, /\bstanmore\b/i] },
  { name: 'Edifier', patterns: [/\bedifier\b/i] },
  { name: 'Klipsch', patterns: [/\bklipsch\b/i] },
  { name: 'Ultimea', patterns: [/\bultimea\b/i] },
  { name: 'Sonos', patterns: [/\bsonos\b/i] },
  { name: 'Polk Audio', patterns: [/\bpolk(?:\s+audio)?\b/i] },
  { name: 'Kicker', patterns: [/\bkicker\b/i] },
  { name: 'Pioneer', patterns: [/\bpioneer\b/i] },
  { name: 'Alpine', patterns: [/\balpine\b/i] },
  { name: 'Kenwood', patterns: [/\bkenwood\b/i] },
  { name: 'Rockford Fosgate', patterns: [/\brockford\s+fosgate\b/i] },
  { name: 'Skar Audio', patterns: [/\bskar\s+audio\b/i] },
  { name: 'KEF', patterns: [/\bkef\b/i] },
  { name: 'ELAC', patterns: [/\belac\b/i] },
  { name: 'Fluance', patterns: [/\bfluance\b/i] },
  { name: 'Micca', patterns: [/\bmicca\b/i] },
  { name: 'Mackie', patterns: [/\bmackie\b/i] },
  { name: 'PreSonus', patterns: [/\bpresonus\b/i] },
  { name: 'KRK', patterns: [/\bkrk\b/i] },
  { name: 'Audioengine', patterns: [/\baudioengine\b/i] },
  { name: 'Philips', patterns: [/\bphilips\b/i] },
  { name: 'ION', patterns: [/\bion\s+audio\b/i, /\bion\b/i] },
  { name: 'Ultimate Ears', patterns: [/\bultimate\s+ears\b/i, /\bmegaboom\b/i, /\bwonderboom\b/i, /\bepicboom\b/i, /\bminiroll\b/i] },
  { name: 'W-King', patterns: [/\bw-?king\b/i] },
  { name: 'Tronsmart', patterns: [/\btronsmart\b/i] },
  { name: 'EarFun', patterns: [/\bearfun\b/i, /\buboom\b/i] },
  { name: 'Roku', patterns: [/\broku\b/i] },
  { name: 'Bang & Olufsen', patterns: [/\bbang\s*&\s*olufsen\b/i, /\bbeosound\b/i] },
  { name: 'Sennheiser', patterns: [/\bsennheiser\b/i] },
  { name: 'Denon', patterns: [/\bdenon\b/i] },
  { name: 'Onkyo', patterns: [/\bonkyo\b/i] },
  { name: 'Monoprice', patterns: [/\bmonoprice\b/i] },
  { name: 'Dayton Audio', patterns: [/\bdayton\s+audio\b/i] },
  { name: 'Pyle', patterns: [/\bpyle\b/i] },
  { name: 'PWBSLAI', patterns: [/\bpwbslai\b/i] },
  { name: 'Tribit', patterns: [/\btribit\b/i, /\bstormbox\b/i, /\bxsound\b/i] },
  { name: 'Tozo', patterns: [/\btozo\b/i] },
  { name: 'DeWalt', patterns: [/\bdewalt\b/i] },
  { name: 'Hisense', patterns: [/\bhisense\b/i] },
  { name: 'Yamaha', patterns: [/\byamaha\b/i] },
  { name: 'Logitech', patterns: [/\blogitech\b/i] },
  { name: 'Creative', patterns: [/\bcreative\b/i] },
  { name: 'TCL', patterns: [/\btcl\b/i] },
  { name: 'Vizio', patterns: [/\bvizio\b/i] },
  { name: 'Beats', patterns: [/\bbeats\b/i] },
  { name: 'Harman Kardon', patterns: [/\bharman\s*kardon\b/i] },
  { name: 'AsperX', patterns: [/\basperx\b/i] },
  { name: 'Passau', patterns: [/\bpassau\b/i] },
];

const MODEL_STOPWORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'wireless',
  'portable',
  'bluetooth',
  'speaker',
  'speakers',
  'free',
  'shipping',
  'prime',
  'amazon',
  'sale',
  'off',
  'coupon',
  'promo',
  'code',
  'select',
  'colors',
  'various',
  'black',
  'white',
  'gray',
  'grey',
  'blue',
  'red',
  'green',
  'purple',
  'pink',
  'silver',
  'standard',
  'waterproof',
  'dustproof',
  'shockproof',
  'ultra',
  'new',
  'at',
  'via',
  'on',
  'in',
  'to',
  'w',
  'gen',
  'pack',
  'pair',
]);

export function decodeHtmlEntities(input) {
  if (!input) return '';
  return String(input)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'");
}

/**
 * Strips HTML tags replacing them with a SINGLE SPACE so adjacent text nodes
 * never glue together (e.g. "<strong>A7DUMBJR</strong>and" -> "A7DUMBJR and").
 */
export function htmlToText(htmlStr) {
  if (!htmlStr) return '';
  const decoded = decodeHtmlEntities(htmlStr);
  return decoded
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[list\]|\[\*\]|\[\/list\]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function unwrapCdata(raw) {
  if (!raw) return '';
  return raw.replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1').trim();
}

function getTagValue(block, tagName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const m = block.match(re);
  return m ? unwrapCdata(m[1]) : '';
}

function getTagAttr(block, tagName, attrName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}\\s+[^>]*${attrName}=["']([^"']+)["'][^>]*\\/?>`, 'i');
  const m = block.match(re);
  return m ? decodeHtmlEntities(m[1]).trim() : '';
}

export function parseRssItems(xml) {
  if (!xml) return [];
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

  for (const block of itemMatches) {
    const title = decodeHtmlEntities(getTagValue(block, 'title')).replace(/\s+/g, ' ').trim();
    const link = decodeHtmlEntities(getTagValue(block, 'link')).trim();
    const pubDate = decodeHtmlEntities(getTagValue(block, 'pubDate')).trim();
    const descriptionRaw = getTagValue(block, 'description');
    const contentRaw = getTagValue(block, 'content:encoded');
    const mediaUrl = getTagAttr(block, 'media:content', 'url');
    const dnPrice = decodeHtmlEntities(getTagValue(block, 'dealnews:price')).trim();
    const dnRetailer = decodeHtmlEntities(getTagValue(block, 'dealnews:retailer')).trim();
    const dnCategory = decodeHtmlEntities(getTagValue(block, 'dealnews:category')).trim();
    const dnExpires = decodeHtmlEntities(getTagValue(block, 'dealnews:expires')).trim();
    const dnCuratorPick = decodeHtmlEntities(getTagValue(block, 'dealnews:curatorPick')).trim();

    if (!title || !link) continue;

    items.push({
      title,
      link,
      pubDate,
      descriptionRaw,
      contentRaw,
      mediaUrl,
      dnPrice,
      dnRetailer,
      dnCategory,
      dnExpires,
      dnCuratorPick: dnCuratorPick.toLowerCase() === 'true',
    });
  }

  return items;
}

export function isSpeakerTitle(title) {
  const lower = title.toLowerCase();
  const hasInclude = INCLUDE_SPEAKER_KEYWORDS.some((kw) => lower.includes(kw));
  if (!hasInclude) return false;

  for (const bad of EXCLUDE_KEYWORDS) {
    if (bad === 'amplifier') {
      // Reject standalone amplifiers unless clearly bundled with speakers.
      if (lower.includes('amplifier') && !/\bwith\s+speakers?\b|\bw\/\s*speakers?\b/i.test(lower)) {
        return false;
      }
      continue;
    }
    if (lower.includes(bad)) {
      return false;
    }
  }
  return true;
}

export function isConfirmedAmazon(item, provider, rawBlob) {
  if (provider === 'dealnews') {
    if (item.dnRetailer && item.dnRetailer.toLowerCase() === 'amazon') return true;
    return false;
  }
  const lower = rawBlob.toLowerCase();
  if (lower.includes('data-store-slug="amazon"')) return true;
  if (lower.includes('data-product-exitwebsite="amazon.com"')) return true;
  if (lower.includes('data-aps-asin=')) return true;
  if (/\bamazon\.com\b/i.test(rawBlob)) return true;
  if (/\bat\s+amazon\b/i.test(item.title) || /\bvia\s+amazon\b/i.test(rawBlob)) return true;
  return false;
}

function stripShippingThresholds(text) {
  return String(text || '')
    .replace(/\bon\s+\$\d+(?:\.\d{2})?\+?\s*(?:orders?)?/gi, ' ')
    .replace(/\$\d+(?:\.\d{2})?\+\s*orders?/gi, ' ')
    .replace(/\borders?\s+(?:over\s+)?\$\d+(?:\.\d{2})?\+?/gi, ' ')
    .replace(/\bshipping\s+is\s+free[^.]*\$/gi, ' ');
}

function parseNumber(raw) {
  if (!raw) return null;
  const num = parseFloat(String(raw).replace(/,/g, ''));
  return Number.isFinite(num) ? Math.round(num * 100) / 100 : null;
}

export function extractPrices(item, plainText, provider) {
  const cleanedTitle = stripShippingThresholds(item.title);
  const cleanedBody = stripShippingThresholds(plainText);

  let price = null;

  if (provider === 'dealnews' && item.dnPrice) {
    const p = parseNumber(item.dnPrice);
    if (p !== null && p >= 5 && p <= 3500) price = p;
  }

  if (price === null && provider === 'slickdeals') {
    const eqMatch = cleanedBody.match(/=\s*\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/);
    if (eqMatch) {
      const p = parseNumber(eqMatch[1]);
      if (p !== null && p >= 5 && p <= 3500) price = p;
    }
  }

  if (price === null) {
    const titleMatch = cleanedTitle.match(/\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/);
    if (titleMatch) {
      const p = parseNumber(titleMatch[1]);
      if (p !== null && p >= 5 && p <= 3500) price = p;
    }
  }

  if (price === null) {
    const forMatch = cleanedBody.match(/\bfor\s+\*?\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i);
    if (forMatch) {
      const p = parseNumber(forMatch[1]);
      if (p !== null && p >= 5 && p <= 3500) price = p;
    }
  }

  if (price === null) return { price: null, originalPrice: null, discountPct: null, savingsUsd: 0 };

  const origCandidates = [];
  const origPatterns = [
    /on\s+sale\s+for\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)\s*-\s*\$/i,
    /\bvs\.?\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
    /\bdown\s+from\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
    /\bregularly\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
    /\breg\.?\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
    /\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)\s+list\s+price/i,
    /90-day\s+average\s+price:\s*\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
  ];

  for (const re of origPatterns) {
    const m = `${cleanedTitle} ${cleanedBody}`.match(re);
    if (m) {
      const candidate = parseNumber(m[1]);
      if (candidate !== null && candidate > price && candidate <= price * 5) {
        origCandidates.push(candidate);
      }
    }
  }

  let originalPrice = origCandidates.length ? Math.max(...origCandidates) : null;

  if (originalPrice === null) {
    const pctMatch = cleanedBody.match(/\b(\d{2})%\s*off\b/i);
    if (pctMatch) {
      const pct = parseInt(pctMatch[1], 10);
      if (pct >= 10 && pct <= 80) {
        const derived = Math.round((price / (1 - pct / 100)) * 100) / 100;
        if (derived > price && derived <= price * 5) {
          originalPrice = derived;
        }
      }
    }
  }

  const savingsUsd =
    originalPrice && originalPrice > price
      ? Math.round((originalPrice - price) * 100) / 100
      : 0;

  const discountPct =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : null;

  return { price, originalPrice, discountPct, savingsUsd };
}

export function extractAsin(rawBlob) {
  if (!rawBlob) return null;
  const decoded = decodeHtmlEntities(rawBlob);
  const attrMatch = decoded.match(/data-aps-asin=["']([A-Z0-9]{10})["']/i);
  if (attrMatch) return attrMatch[1].toUpperCase();

  const urlMatch = decoded.match(
    /amazon\.com\/(?:[^"'\s<>]+\/)?(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?#"'&\s]|$)/i
  );
  if (urlMatch) return urlMatch[1].toUpperCase();

  return null;
}

export function extractImage(item, rawBlob) {
  if (item.mediaUrl && /^https:\/\//i.test(item.mediaUrl)) {
    return item.mediaUrl;
  }
  const decoded = decodeHtmlEntities(rawBlob);
  const imgMatch = decoded.match(/<img[^>]+src=["'](https:\/\/[^"']+)["']/i);
  if (imgMatch) {
    return imgMatch[1];
  }
  return null;
}

export function extractCoupon(title, plainText) {
  const combined = `${title} . ${plainText}`;

  // 1. Promo code extraction — case-sensitive capture group so lowercase words are never glued!
  const codeRe =
    /(?:[Pp][Rr][Oo][Mm][Oo]|[Cc][Oo][Uu][Pp][Oo][Nn]|[Dd][Ii][Ss][Cc][Oo][Uu][Nn][Tt])\s+[Cc][Oo][Dd][Ee]\s*[:#]?\s*["']?([A-Z0-9]{5,18})\b/g;

  let codeMatch;
  while ((codeMatch = codeRe.exec(combined)) !== null) {
    const code = codeMatch[1];
    if (COUPON_STOPWORDS.has(code)) continue;
    const hasDigit = /\d/.test(code);
    if (!hasDigit && code.length < 6) continue;

    const windowStart = Math.max(0, codeMatch.index - 80);
    const windowEnd = Math.min(combined.length, codeMatch.index + codeMatch[0].length + 80);
    const snippet = combined.slice(windowStart, windowEnd);
    const savingsMatch = snippet.match(/(\$\d+(?:\.\d{2})?\s*off|\b\d{1,2}%\s*off\b)/i);
    const label = savingsMatch
      ? `Código ${savingsMatch[1].toUpperCase()}`
      : `Código promocional`;

    return {
      hasCoupon: true,
      type: 'code',
      code,
      label,
      instructions: `Copia el código ${code} y pégalo al finalizar la compra en Amazon.`,
    };
  }

  // 2. On-page clippable coupon detection (check detailed body text first for exact savings)
  const clipRe =
    /clip(?:'|’)?\s+(?:the\s+)?(?:[\w$-]+\s+){0,4}coupon|on-page\s+coupon|w\/\s*coupon|with\s+coupon|\b\d+%\s*off\s*coupon|\$\d+(?:\.\d{2})?\s*off\s*(?:when you\s*)?(?:'?clip'?\s*(?:the\s*)?)?coupon/i;

  const clipInBody = plainText.match(clipRe);
  const clipMatch = clipInBody || combined.match(clipRe);
  if (clipMatch) {
    const sourceText = clipInBody ? plainText : combined;
    const idx = clipMatch.index ?? 0;
    const snippet = sourceText.slice(Math.max(0, idx - 60), Math.min(sourceText.length, idx + 80));
    const savingsMatch = snippet.match(/(\$\d+(?:\.\d{2})?\s*off|\b\d{1,2}%\s*off\b)/i);
    const label = savingsMatch
      ? `Cupón ${savingsMatch[1].toUpperCase()}`
      : 'Cupón en página';

    return {
      hasCoupon: true,
      type: 'clip',
      code: null,
      label,
      instructions: 'Activa la casilla del cupón en la página del producto en Amazon.',
    };
  }

  return {
    hasCoupon: false,
    type: 'none',
    code: null,
    label: null,
    instructions: null,
  };
}

export function cleanQueryForAmazon(title) {
  let q = String(title || '')
    .replace(/^\$\d+(?:,\d{3})*(?:\.\d{2})?\*?\s*[:|–-]\s*/g, '')
    .replace(/\+\s*free\s+shipping.*$/i, '')
    .replace(/\b(?:w\/|with)\s+(?:prime|coupon|promo\s+code).*$/i, '')
    .replace(/\b(?:for|at)\s+\$\d+(?:,\d{3})*(?:\.\d{2})?\*?/gi, '')
    .replace(/\$\d+(?:,\d{3})*(?:\.\d{2})?\*?(?:\s+AC\b)?/gi, '')
    .replace(/\bat\s+amazon\b/gi, '')
    .replace(/\((?:various|select\s+colors?|standard|black|white|gray|grey|purple|blue)\)/gi, '')
    .replace(/[|*]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = q.split(' ').slice(0, 9);
  return words.join(' ').trim();
}

export function cleanDisplayTitle(title) {
  return String(title || '')
    .replace(/^\$\d+(?:,\d{3})*(?:\.\d{2})?\*?\s*[:|–-]\s*/g, '')
    .replace(/\s*\+\s*free\s+shipping.*$/i, '')
    .replace(/\s+\bfor\s+\$\d+(?:,\d{3})*(?:\.\d{2})?\*?\s*$/i, '')
    .replace(/\s+\$\d+(?:,\d{3})*(?:\.\d{2})?\*?(?:\s+AC\b|\s+(?:at\s+amazon|w\/\s*(?:prime|coupon).*))?$/i, '')
    .replace(/\s+at\s+amazon\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectBrand(title) {
  for (const entry of KNOWN_BRANDS) {
    if (entry.patterns.some((re) => re.test(title))) {
      return entry.name;
    }
  }
  return 'Otra marca';
}

export function detectCategory(title) {
  const lower = title.toLowerCase();

  if (/car\s+speaker|coaxial|marine\b|boat\s+speaker|\b6x9\b|6\.5".*car|component\s+speaker|car\s+audio|car\s+subwoofer/.test(lower)) {
    return { slug: 'auto', label: 'Auto / Marino' };
  }
  if (/\bsubwoofer\b/.test(lower) && !/soundbar|sound\s*bar|2\.1\s+computer|computer\s+speaker/.test(lower)) {
    return { slug: 'subwoofer', label: 'Subwoofers' };
  }
  if (/soundbar|sound\s*bar|tv\s+speaker|theater\s+bar/.test(lower)) {
    return { slug: 'barra', label: 'Barras de Sonido' };
  }
  if (/bookshelf|floorstanding|tower\s+speaker|center\s+channel|horn-loaded|passive\s+speaker|home\s+theater|stereo\s+system|surround\s+speaker/.test(lower)) {
    return { slug: 'hifi', label: 'Hi-Fi / Bookshelf' };
  }
  if (/studio\s+monitor|computer\s+(?:hi-?fi\s+)?(?:stereo\s+)?speaker|pc\s+speaker|desktop\s+speaker|promedia|\bpebble\b/.test(lower)) {
    return { slug: 'escritorio', label: 'Estudio / PC' };
  }
  if (/echo\s+(?:dot|pop|studio|show|spot)|homepod|\bsonos\b|smart\s+speaker|alexa|wi-fi\s+speaker/.test(lower)) {
    return { slug: 'inteligente', label: 'Inteligente / Wi-Fi' };
  }
  if (/karaoke|partybox|party\s+speaker|boombox|pa\s+system|outdoor\s+speaker|patio\s+speaker|rock\s+speaker|megaphone/.test(lower)) {
    return { slug: 'fiesta', label: 'Fiesta / Exterior' };
  }
  return { slug: 'portatil', label: 'Bluetooth Portátil' };
}

function makeModelKey(deal) {
  const brand = (deal.brand || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const tokens = cleanQueryForAmazon(deal.title)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !MODEL_STOPWORDS.has(t));
  const core = [...new Set(tokens)].slice(0, 4).join('-');
  return `${brand}:${core}`;
}

function stableId(prefix, seed) {
  let hash = 5381;
  for (let i = 0; i < seed.length; i += 1) {
    hash = ((hash << 5) + hash + seed.charCodeAt(i)) >>> 0;
  }
  return `${prefix}-${hash.toString(36)}`;
}

function parseIsoDate(raw) {
  const ms = Date.parse(raw || '');
  return Number.isFinite(ms) ? new Date(ms).toISOString() : new Date().toISOString();
}

function normalizeItem(item, feed) {
  const rawBlob = `${item.title}\n${item.descriptionRaw || ''}\n${item.contentRaw || ''}`;
  if (!isConfirmedAmazon(item, feed.provider, rawBlob)) return null;
  if (!isSpeakerTitle(item.title)) return null;

  const plainText = htmlToText(`${item.descriptionRaw || ''} ${item.contentRaw || ''}`);
  const { price, originalPrice, discountPct, savingsUsd } = extractPrices(
    item,
    plainText,
    feed.provider
  );
  if (price === null) return null;

  const asin = extractAsin(rawBlob);
  const query = cleanQueryForAmazon(item.title);
  const amazonUrl = asin
    ? `https://www.amazon.com/dp/${asin}`
    : `https://www.amazon.com/s?k=${encodeURIComponent(query)}&i=electronics&s=price-asc-rank`;
  const couponSearchUrl = `https://www.amazon.com/s?k=${encodeURIComponent(
    `${query} coupon`
  )}&i=electronics`;

  const coupon = extractCoupon(item.title, plainText);
  const category = detectCategory(item.title);
  const brand = detectBrand(item.title);
  const image = extractImage(item, rawBlob);
  const publishedAt = parseIsoDate(item.pubDate);

  const pubMs = Date.parse(publishedAt);
  if (Number.isFinite(pubMs) && Date.now() - pubMs > MAX_DEAL_AGE_MS) {
    return null;
  }

  const snippet = plainText
    .replace(/Thumb Score:\s*[-+]?\d+/i, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 170);

  const waterproof =
    /waterproof|ipx\d|ip6\d|ip5\d|shower|marine|weatherproof|splashproof/i.test(
      `${item.title} ${snippet}`
    );

  return {
    id: asin ? `amz-${asin}` : stableId(feed.provider, item.link || item.title),
    asin: asin || null,
    hasDirectAsin: Boolean(asin),
    title: cleanDisplayTitle(item.title),
    brand,
    isKnownBrand: brand !== 'Otra marca',
    category: category.slug,
    categoryLabel: category.label,
    price,
    originalPrice,
    discountPct,
    savingsUsd,
    currency: 'USD',
    amazonUrl,
    dealUrl: item.link,
    couponSearchUrl,
    image,
    coupon,
    freeShipping: /free\s+shipping/i.test(`${item.title} ${plainText}`),
    prime: /\bprime\b/i.test(`${item.title} ${plainText}`),
    waterproof,
    snippet,
    publishedAt,
    sources: [feed.provider === 'dealnews' ? 'DealNews' : 'Slickdeals'],
    curatorPick: Boolean(item.dnCuratorPick),
  };
}

function couponRank(coupon) {
  if (!coupon || !coupon.hasCoupon) return 0;
  return coupon.type === 'code' ? 2 : 1;
}

function pickHigherResImage(a, b) {
  if (!a) return b || null;
  if (!b) return a || null;
  const score = (u) => {
    const m = u.match(/(\d{2,4})x(\d{2,4})/);
    if (m) return parseInt(m[1], 10) * parseInt(m[2], 10);
    const hw = u.match(/[?&]h=(\d+)/);
    if (hw) return parseInt(hw[1], 10) * parseInt(hw[1], 10);
    return 50000;
  };
  return score(b) > score(a) ? b : a;
}

function mergeTwoDeals(existing, incoming) {
  const preferIncomingPrice = incoming.price < existing.price;
  const winnerPrice = preferIncomingPrice ? incoming.price : existing.price;
  const bestOriginal =
    [existing.originalPrice, incoming.originalPrice]
      .filter((v) => typeof v === 'number' && v > winnerPrice)
      .sort((a, b) => b - a)[0] || null;
  const savingsUsd = bestOriginal ? Math.round((bestOriginal - winnerPrice) * 100) / 100 : 0;
  const discountPct = bestOriginal
    ? Math.round(((bestOriginal - winnerPrice) / bestOriginal) * 100)
    : null;

  const hasIncomingAsin = Boolean(incoming.asin);
  const hasExistingAsin = Boolean(existing.asin);
  const asin = existing.asin || incoming.asin || null;
  const amazonUrl = hasExistingAsin
    ? existing.amazonUrl
    : hasIncomingAsin
      ? incoming.amazonUrl
      : existing.amazonUrl;

  const bestCoupon =
    couponRank(incoming.coupon) > couponRank(existing.coupon)
      ? incoming.coupon
      : existing.coupon;

  const sources = [...new Set([...(existing.sources || []), ...(incoming.sources || [])])];

  const publishedAt =
    Date.parse(incoming.publishedAt) > Date.parse(existing.publishedAt)
      ? incoming.publishedAt
      : existing.publishedAt;

  const brand =
    existing.brand && existing.brand !== 'Otra marca'
      ? existing.brand
      : incoming.brand || 'Otra marca';

  return {
    ...existing,
    asin,
    hasDirectAsin: Boolean(asin),
    brand,
    isKnownBrand: brand !== 'Otra marca',
    price: winnerPrice,
    originalPrice: bestOriginal,
    discountPct,
    savingsUsd,
    amazonUrl,
    dealUrl: preferIncomingPrice ? incoming.dealUrl : existing.dealUrl,
    image: pickHigherResImage(existing.image, incoming.image),
    coupon: bestCoupon,
    freeShipping: Boolean(existing.freeShipping || incoming.freeShipping),
    prime: Boolean(existing.prime || incoming.prime),
    waterproof: Boolean(existing.waterproof || incoming.waterproof),
    publishedAt,
    sources,
    curatorPick: Boolean(existing.curatorPick || incoming.curatorPick),
    title:
      existing.title.length >= incoming.title.length && existing.title.length <= 120
        ? existing.title
        : incoming.title,
  };
}

export function sortDeals(deals) {
  return [...deals].sort((a, b) => {
    if (a.price !== b.price) return a.price - b.price;
    const cDiff = couponRank(b.coupon) - couponRank(a.coupon);
    if (cDiff !== 0) return cDiff;
    return Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0);
  });
}

export function mergeDeals(primaryDeals = [], secondaryDeals = []) {
  const combined = [...primaryDeals, ...secondaryDeals].filter(
    (d) => d && typeof d.price === 'number' && d.price > 0 && d.title && d.amazonUrl
  );

  const byAsin = new Map();
  const nonAsinList = [];

  for (const deal of combined) {
    // Re-normalize legacy Anker / Soundcore brand label & backfill rich filter fields
    const normalizedBrand =
      deal.brand === 'Anker / Soundcore'
        ? 'Soundcore (Anker)'
        : deal.brand || detectBrand(deal.title);

    const normalized = {
      ...deal,
      brand: normalizedBrand,
      isKnownBrand:
        typeof deal.isKnownBrand === 'boolean'
          ? normalizedBrand !== 'Otra marca'
          : normalizedBrand !== 'Otra marca',
      waterproof:
        typeof deal.waterproof === 'boolean'
          ? deal.waterproof
          : /waterproof|ipx\d|ip6\d|ip5\d|shower|marine|weatherproof|splashproof/i.test(
              `${deal.title} ${deal.snippet || ''}`
            ),
      savingsUsd:
        typeof deal.savingsUsd === 'number'
          ? deal.savingsUsd
          : deal.originalPrice && deal.originalPrice > deal.price
            ? Math.round((deal.originalPrice - deal.price) * 100) / 100
            : 0,
      sources: [...(deal.sources || [])],
    };

    if (normalized.asin) {
      const key = normalized.asin.toUpperCase();
      if (byAsin.has(key)) {
        byAsin.set(key, mergeTwoDeals(byAsin.get(key), normalized));
      } else {
        byAsin.set(key, normalized);
      }
    } else {
      nonAsinList.push(normalized);
    }
  }

  const result = [...byAsin.values()];

  for (const candidate of nonAsinList) {
    const cKey = makeModelKey(candidate);
    let matchedIdx = -1;
    if (cKey && !cKey.endsWith(':')) {
      matchedIdx = result.findIndex((existing) => {
        const eKey = makeModelKey(existing);
        if (eKey !== cKey) return false;
        const ratio =
          Math.abs(existing.price - candidate.price) /
          Math.max(existing.price, candidate.price);
        return ratio <= 0.2;
      });
    }
    if (matchedIdx >= 0) {
      result[matchedIdx] = mergeTwoDeals(result[matchedIdx], candidate);
    } else {
      result.push(candidate);
    }
  }

  return sortDeals(result);
}

async function fetchSingleFeed(feed, timeoutMs = 8000) {
  const started = Date.now();
  try {
    const response = await fetch(feed.url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
      },
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!response.ok) {
      return {
        source: {
          id: feed.id,
          label: feed.label,
          ok: false,
          status: response.status,
          itemsParsed: 0,
          itemsKept: 0,
          ms: Date.now() - started,
        },
        deals: [],
      };
    }

    const xml = await response.text();
    const rawItems = parseRssItems(xml);
    const deals = [];
    for (const rawItem of rawItems) {
      const normalized = normalizeItem(rawItem, feed);
      if (normalized) deals.push(normalized);
    }

    return {
      source: {
        id: feed.id,
        label: feed.label,
        ok: true,
        status: response.status,
        itemsParsed: rawItems.length,
        itemsKept: deals.length,
        ms: Date.now() - started,
      },
      deals,
    };
  } catch (err) {
    return {
      source: {
        id: feed.id,
        label: feed.label,
        ok: false,
        status: 0,
        error: err?.message || 'Fetch error',
        itemsParsed: 0,
        itemsKept: 0,
        ms: Date.now() - started,
      },
      deals: [],
    };
  }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchInBatches(feeds, batchSize, timeoutMs) {
  const results = [];
  for (let i = 0; i < feeds.length; i += batchSize) {
    const batch = feeds.slice(i, i + batchSize);
    const batchResults = await Promise.all(batch.map((feed) => fetchSingleFeed(feed, timeoutMs)));
    results.push(...batchResults);
  }
  return results;
}

export async function fetchLiveDeals({ timeoutMs = 8000 } = {}) {
  const sdPromise = fetchInBatches(SLICKDEALS_FEEDS, 8, timeoutMs);

  const dnResults = [];
  for (let i = 0; i < DEALNEWS_FEEDS.length; i += 1) {
    if (i > 0) await delay(350);
    dnResults.push(await fetchSingleFeed(DEALNEWS_FEEDS[i], timeoutMs));
  }

  const sdResults = await sdPromise;
  const allResults = [...sdResults, ...dnResults];

  const rawDeals = allResults.flatMap((r) => r.deals);
  const deals = mergeDeals(rawDeals, []);
  const sources = allResults.map((r) => r.source);

  return buildPayload(deals, sources);
}

/**
 * Live on-demand Amazon speaker search against Slickdeals RSS feeds.
 */
export async function searchLiveSpeakerDeals(rawQuery, { timeoutMs = 7000 } = {}) {
  const query = String(rawQuery || '').replace(/[^\w\s-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (query.length < 2) {
    return { query, updatedAt: new Date().toISOString(), deals: [], sources: [] };
  }

  const feeds = [
    {
      id: 'live_search_title',
      label: `Búsqueda: ${query}`,
      provider: 'slickdeals',
      url: `https://slickdeals.net/newsearch.php?rss=1&q=${encodeURIComponent(query)}&searcharea=deals&searchin=title&isUserSearch=1`,
    },
    {
      id: 'live_search_amazon',
      label: `Búsqueda Amazon: ${query}`,
      provider: 'slickdeals',
      url: `https://slickdeals.net/newsearch.php?rss=1&q=${encodeURIComponent(`${query} amazon`)}&searcharea=deals&searchin=first&isUserSearch=1`,
    },
  ];

  const results = await Promise.all(feeds.map((feed) => fetchSingleFeed(feed, timeoutMs)));
  const rawDeals = results.flatMap((r) => r.deals).map((d) => ({ ...d, liveSearch: true }));
  const deals = mergeDeals(rawDeals, []);
  const sources = results.map((r) => r.source);

  return {
    query,
    updatedAt: new Date().toISOString(),
    totalDeals: deals.length,
    deals,
    sources,
  };
}

export function buildPayload(deals, sources = []) {
  const sorted = sortDeals(deals);
  const couponDeals = sorted.filter((d) => d.coupon && d.coupon.hasCoupon).length;
  const couponCodeCount = sorted.filter((d) => d.coupon && d.coupon.type === 'code').length;
  const couponClipCount = sorted.filter((d) => d.coupon && d.coupon.type === 'clip').length;
  const directAsinDeals = sorted.filter((d) => d.hasDirectAsin).length;
  const minPrice = sorted.length ? sorted[0].price : null;
  const maxPrice = sorted.length ? sorted[sorted.length - 1].price : null;

  const byCategory = {};
  for (const cat of CATEGORIES) byCategory[cat.slug] = 0;
  const byBrand = {};

  for (const d of sorted) {
    byCategory[d.category] = (byCategory[d.category] || 0) + 1;
    const brandName = d.brand || 'Otra marca';
    byBrand[brandName] = (byBrand[brandName] || 0) + 1;
  }

  return {
    updatedAt: new Date().toISOString(),
    totalDeals: sorted.length,
    couponDeals,
    directAsinDeals,
    cheapestPrice: minPrice,
    stats: {
      minPrice,
      maxPrice,
      byCategory,
      byBrand,
      couponCodeCount,
      couponClipCount,
    },
    sources,
    deals: sorted,
  };
}
