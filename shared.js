/* ============================================================================
   GIRLWARE — Shared Catalog Data, Persistent Bag/Wishlist & Global UI Shell
   Shared across index.html, shop.html, reels.html, about.html, contact.html
   ============================================================================ */

export const FABRIC_PROFILES = {
  light: {
    label: 'Airy Organza',
    gravity: -18.5,
    damping: 0.944,
    stretchStiff: 0.74,
    shearStiff: 0.46,
    bendStiff: 0.26,
    dragAir: 1.24,
    swayStiff: 38,
    swayDamp: 6.0,
    sheen: 0.58,
    roughness: 0.74,
  },
  medium: {
    label: 'Flowing Chanderi',
    gravity: -20.5,
    damping: 0.94,
    stretchStiff: 0.82,
    shearStiff: 0.56,
    bendStiff: 0.38,
    dragAir: 1.0,
    swayStiff: 32,
    swayDamp: 6.4,
    sheen: 0.46,
    roughness: 0.76,
  },
  heavy: {
    label: 'Weighted Silk',
    gravity: -23.0,
    damping: 0.936,
    stretchStiff: 0.88,
    shearStiff: 0.65,
    bendStiff: 0.48,
    dragAir: 0.84,
    swayStiff: 28,
    swayDamp: 6.8,
    sheen: 0.72,
    roughness: 0.56,
  },
};

export const KURTHAS = [
  // Tip: To upgrade any kurtha to real multi-angle studio photo scrubbing,
  // add `frames360: ['assets/360/amethyst-silk/01.webp', ...]` (12-24 angles).
  {
    id: 'rose-organza',
    name: 'Dusty Rose Silk Organza Kurtha',
    fabric: 'Sheer Silk Organza',
    category: 'Airy',
    badge: 'Bestseller',
    weight: 'light',
    price: '$146',
    priceNum: 146,
    color: '#d98fa7',
    craft: 'Champagne Zari',
    care: 'Dry Clean',
    desc: 'Dusty rose organza layered over a tonal silk slip with champagne floral zari.',
    image: 'assets/kurthas/rose-organza.webp',
  },
  {
    id: 'amethyst-silk',
    name: 'Amethyst Zari Silk Kurtha',
    fabric: 'Pure Amethyst Silk',
    category: 'Festive',
    badge: 'Signature',
    weight: 'heavy',
    price: '$158',
    priceNum: 158,
    color: '#6b3285',
    craft: 'Silver-Rose Zari',
    care: 'Dry Clean',
    desc: 'Imperial amethyst pure silk kurtha finished with luminous floral zari embroidery.',
    image: 'assets/kurthas/amethyst-silk.webp',
  },
  {
    id: 'ivory-chikankari',
    name: 'Ivory Lucknowi Chikankari Kurtha',
    fabric: 'Fine Mulmul Cotton',
    category: 'Airy',
    badge: 'Handcrafted',
    weight: 'light',
    price: '$112',
    priceNum: 112,
    color: '#f0e9df',
    craft: 'Shadow-Work Lace',
    care: 'Hand Wash',
    desc: 'Featherlight ivory mulmul embroidered with tonal Lucknowi florals and lace cuffs.',
    image: 'assets/kurthas/ivory-chikankari.webp',
  },
  {
    id: 'lavender-chanderi',
    name: 'Pastel Lavender Chanderi Kurtha',
    fabric: 'Chanderi Silk-Cotton',
    category: 'Airy',
    badge: 'New',
    weight: 'medium',
    price: '$132',
    priceNum: 132,
    color: '#c9b1dc',
    craft: 'Pearl & Rose Zari',
    care: 'Dry Clean',
    desc: 'Soft pastel lavender Chanderi detailed with antique gold florals and sheer sheen.',
    image: 'assets/kurthas/lavender-chanderi.webp',
  },
  {
    id: 'crimson-banarasi',
    name: 'Crimson Banarasi Brocade Kurtha',
    fabric: 'Pure Banarasi Silk',
    category: 'Festive',
    badge: 'Heirloom',
    weight: 'heavy',
    price: '$168',
    priceNum: 168,
    color: '#911f2b',
    craft: 'Kadwa Brocade',
    care: 'Dry Clean',
    desc: 'Ruby-crimson Banarasi silk woven with shimmering gold floral motifs and wide hem.',
    image: 'assets/kurthas/crimson-banarasi.webp',
  },
  {
    id: 'emerald-chanderi',
    name: 'Emerald Zari Chanderi Kurtha',
    fabric: 'Chanderi Silk-Cotton',
    category: 'Festive',
    badge: 'Limited',
    weight: 'medium',
    price: '$138',
    priceNum: 138,
    color: '#1b634a',
    craft: 'Antique Zari Yoke',
    care: 'Dry Clean',
    desc: 'Deep emerald Chanderi kurtha featuring an ornate gold yoke and scattered butis.',
    image: 'assets/kurthas/emerald-chanderi.webp',
  },
  {
    id: 'marigold-silk',
    name: 'Marigold Raw Silk Kurtha',
    fabric: 'Handwoven Raw Silk',
    category: 'Festive',
    badge: 'Festive',
    weight: 'heavy',
    price: '$124',
    priceNum: 124,
    color: '#d99a32',
    craft: 'Zari & Gota Patti',
    care: 'Dry Clean',
    desc: 'Sunlit saffron-marigold raw silk kurtha finished with antique gold gota florals.',
    image: 'assets/kurthas/marigold-silk.webp',
  },
  {
    id: 'indigo-linen',
    name: 'Royal Indigo Handloom Kurtha',
    fabric: 'Handloom Linen',
    category: 'Artisan',
    badge: 'Artisan',
    weight: 'medium',
    price: '$104',
    priceNum: 104,
    color: '#29406b',
    craft: 'Ivory Mirror Yoke',
    care: 'Gentle Wash',
    desc: 'Breathable deep indigo handloom linen accented with refined ivory mirror threadwork.',
    image: 'assets/kurthas/indigo-linen.webp',
  },
];

export const REELS_DATA = [
  {
    id: 'reel-amethyst',
    title: 'Amethyst Zari Silk',
    platform: 'Instagram Reel',
    platformKey: 'Instagram',
    views: '18.4K',
    video: 'assets/reels/reel-amethyst.mp4',
    garmentId: 'amethyst-silk',
  },
  {
    id: 'reel-organza',
    title: 'Dusty Rose Organza',
    platform: 'TikTok',
    platformKey: 'TikTok',
    views: '31.2K',
    video: 'assets/reels/reel-organza.mp4',
    garmentId: 'rose-organza',
  },
  {
    id: 'reel-festive',
    title: 'Festive Silk Edit',
    platform: 'YT Short',
    platformKey: 'Shorts',
    views: '14.9K',
    video: 'assets/reels/reel-festive.mp4',
    garmentId: 'crimson-banarasi',
  },
  {
    id: 'reel-craft',
    title: 'Hand Zari Atelier',
    platform: 'Instagram Reel',
    platformKey: 'Instagram',
    views: '24.6K',
    video: 'assets/reels/reel-craft.mp4',
    garmentId: 'emerald-chanderi',
  },
  {
    id: 'reel-chikankari',
    title: 'Ivory Mulmul Chikan',
    platform: 'TikTok',
    platformKey: 'TikTok',
    views: '19.8K',
    video: 'assets/reels/reel-chikankari.mp4',
    garmentId: 'ivory-chikankari',
  },
];

export function wrapIndex(val, len) {
  return ((val % len) + len) % len;
}

export function shortestSignedOffset(itemIdx, pos, len) {
  let diff = ((itemIdx - pos) % len + len) % len;
  if (diff > len / 2) diff -= len;
  return diff;
}

export const WHATSAPP_PHONE = '9779849809355';

export function openWhatsAppChat(message) {
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  return url;
}

export function buildBagWhatsAppMessage() {
  const lines = ['Hello GIRLWARE Atelier, I would like to book / order:'];
  let totalUsd = 0;
  store.bag.forEach((entry, i) => {
    const lineTotal = entry.priceNum * entry.qty;
    totalUsd += lineTotal;
    lines.push(`${i + 1}. ${entry.name} — Size ${entry.size} × ${entry.qty} ($${lineTotal})`);
  });
  lines.push('');
  lines.push(`Subtotal: $${totalUsd}`);
  lines.push('Please confirm availability & delivery details.');
  return lines.join('\n');
}
const BAG_KEY = 'girlware_bag_v1';
const WISH_KEY = 'girlware_wish_v1';

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const store = {
  bag: loadJSON(BAG_KEY, []),
  wishlist: new Set(loadJSON(WISH_KEY, [])),
};

function persistStore() {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(store.bag));
    localStorage.setItem(WISH_KEY, JSON.stringify(Array.from(store.wishlist)));
  } catch {
    /* ignore storage quota errors */
  }
}

// ============================================================================
// Global UI Shell Controller (Toast, Bag Drawer, Quick View, Back-to-Top)
// ============================================================================
let toastTimer = null;

export function showToast(msg) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
}

export function syncWishBadges() {
  const n = store.wishlist.size;
  const h = document.getElementById('wishCount');
  const m = document.getElementById('mobileWishCount');
  if (h) h.textContent = n;
  if (m) m.textContent = n;
}

export function popBadge(el) {
  if (!el) return;
  el.classList.remove('badge-pop');
  void el.offsetWidth;
  el.classList.add('badge-pop');
}

export function toggleWishlist(item) {
  if (store.wishlist.has(item.id)) {
    store.wishlist.delete(item.id);
    showToast(`Removed ${item.name}`);
  } else {
    store.wishlist.add(item.id);
    showToast(`Saved ${item.name}`);
  }
  persistStore();
  syncWishBadges();
  popBadge(document.getElementById('wishCount'));
}

export function renderBag() {
  const bagItemsList = document.getElementById('bagItemsList');
  const bagSubtotal = document.getElementById('bagSubtotal');
  const bagCountEl = document.getElementById('bagCount');
  const mobileBagCountEl = document.getElementById('mobileBagCount');

  const totalQty = store.bag.reduce((sum, it) => sum + it.qty, 0);
  const totalUsd = store.bag.reduce((sum, it) => sum + it.priceNum * it.qty, 0);

  if (bagCountEl) bagCountEl.textContent = totalQty;
  if (mobileBagCountEl) mobileBagCountEl.textContent = totalQty;
  if (bagSubtotal) bagSubtotal.textContent = `$${totalUsd}`;
  if (!bagItemsList) return;

  if (store.bag.length === 0) {
    bagItemsList.innerHTML = `<div class="bag-empty">Your bag is empty.</div>`;
    return;
  }

  bagItemsList.innerHTML = '';
  store.bag.forEach((entry, idx) => {
    const row = document.createElement('div');
    row.className = 'bag-item-row';
    row.innerHTML = `
      <img class="bag-item-thumb" src="${entry.image}" alt="${entry.name}" />
      <div class="bag-item-info">
        <div class="bag-item-top">
          <h4>${entry.name}</h4>
          <button class="bag-remove-btn" aria-label="Remove item">Remove</button>
        </div>
        <div class="bag-item-meta">Size ${entry.size}</div>
        <div class="bag-item-controls">
          <div class="qty-stepper" aria-label="Item quantity">
            <button type="button" class="qty-btn bag-minus" aria-label="Decrease quantity">&minus;</button>
            <span class="qty-val">${entry.qty}</span>
            <button type="button" class="qty-btn bag-plus" aria-label="Increase quantity">+</button>
          </div>
          <div class="bag-item-price">$${entry.priceNum * entry.qty}</div>
        </div>
      </div>
    `;

    row.querySelector('.bag-remove-btn').addEventListener('click', () => {
      store.bag.splice(idx, 1);
      persistStore();
      renderBag();
    });
    row.querySelector('.bag-minus').addEventListener('click', () => {
      if (entry.qty > 1) entry.qty -= 1;
      else store.bag.splice(idx, 1);
      persistStore();
      renderBag();
    });
    row.querySelector('.bag-plus').addEventListener('click', () => {
      entry.qty = Math.min(10, entry.qty + 1);
      persistStore();
      renderBag();
    });
    bagItemsList.appendChild(row);
  });
}

export function openBagPanel() {
  renderBag();
  const backdrop = document.getElementById('bagDrawerBackdrop');
  if (!backdrop) return;
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
}

export function closeBagPanel() {
  const backdrop = document.getElementById('bagDrawerBackdrop');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
}

export function addItemToBag(item, size, qty = 1) {
  const existing = store.bag.find((b) => b.id === item.id && b.size === size);
  if (existing) existing.qty += qty;
  else {
    store.bag.push({
      id: item.id,
      name: item.name,
      image: item.image,
      priceNum: item.priceNum,
      size,
      qty,
    });
  }
  persistStore();
  renderBag();
  popBadge(document.getElementById('bagCount'));
  popBadge(document.getElementById('mobileBagCount'));
  openBagPanel();
  showToast(`Added ${qty} × ${item.name} (${size})`);
}

// ============================================================================
// Tailored Back-of-Garment Procedural Texture Builder (For Realistic 360° Spin)
// Preserves exact garment cutout alpha while crafting a clean tailored back weave
// ============================================================================
const backTexCache = new Map();

export function buildTailoredBackCanvas(img) {
  const w = 512;
  const h = Math.round((img.naturalHeight / Math.max(1, img.naturalWidth)) * w) || 682;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // 1. Clean mirrored garment cutout so silhouette, sleeves & zari hem align seamlessly from behind
  ctx.save();
  ctx.translate(w, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(img, 0, 0, w, h);
  ctx.restore();

  // 2. Subtle uniform studio back-light shading + delicate woven slub lines (zero hard patch!)
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = '#220c2e';
  ctx.globalAlpha = 0.09;
  ctx.fillRect(0, h * 0.16, w, h * 0.84);

  ctx.fillStyle = '#ffffff';
  ctx.globalAlpha = 0.035;
  for (let y = Math.round(h * 0.17); y < h; y += 6) {
    ctx.fillRect(0, y, w, 1);
  }
  ctx.restore();
  return c;
}

export function getTailoredBackDataURL(item) {
  if (backTexCache.has(item.id)) return Promise.resolve(backTexCache.get(item.id));
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const url = buildTailoredBackCanvas(img, item.color).toDataURL('image/webp', 0.86);
        backTexCache.set(item.id, url);
        resolve(url);
      } catch {
        resolve(item.image);
      }
    };
    img.onerror = () => resolve(item.image);
    img.src = item.image;
  });
}

let modalItemIndex = 0;
let modalQty = 1;
let selectedSize = 'M';
const modal360 = {
  active: false,
  angle: 0,
  autoSpin: false,
  dragging: false,
  startX: 0,
  startAngle: 0,
  raf: null,
  lastTime: 0,
  currentItem: null,
};

function updateModal360Visual() {
  const card = document.getElementById('modal360Card');
  const degEl = document.getElementById('modal360Deg');
  const imgEl = document.getElementById('modalImg');
  if (!card) return;

  const deg = ((modal360.angle % 360) + 360) % 360;
  const sideLabel = deg < 45 || deg >= 315 ? 'Front' : deg < 135 ? 'Side' : deg < 225 ? 'Back' : 'Side';
  if (degEl) degEl.textContent = `${Math.round(deg)}° · ${sideLabel}`;

  const frames = modal360.currentItem?.frames360;
  if (Array.isArray(frames) && frames.length >= 4 && imgEl) {
    // True multi-angle studio photo sequence scrubbing!
    const fIdx = Math.floor((deg / 360) * frames.length) % frames.length;
    if (imgEl.dataset.frameSrc !== frames[fIdx]) {
      imgEl.dataset.frameSrc = frames[fIdx];
      imgEl.src = frames[fIdx];
    }
    card.style.transform = 'rotateY(0deg)';
  } else {
    // Smooth 3D dual-shell turntable rotation
    card.style.transform = `rotateY(${modal360.angle.toFixed(1)}deg)`;
  }
}

function tickModal360(now) {
  if (!modal360.active || !modal360.autoSpin) {
    modal360.raf = null;
    return;
  }
  const dt = Math.min(0.05, Math.max(0.004, (now - modal360.lastTime) / 1000));
  modal360.lastTime = now;
  if (!modal360.dragging) {
    modal360.angle = (modal360.angle + dt * 42) % 360;
    updateModal360Visual();
  }
  modal360.raf = requestAnimationFrame(tickModal360);
}

function setModal360Active(enabled) {
  const visual = document.querySelector('.modal-visual');
  const toggleBtn = document.getElementById('modal360Toggle');
  modal360.active = enabled;
  modal360.autoSpin = enabled;
  if (!enabled) {
    modal360.angle = 0;
    if (modal360.raf) cancelAnimationFrame(modal360.raf);
    modal360.raf = null;
  }
  if (visual) visual.classList.toggle('is-360', enabled);
  if (toggleBtn) {
    toggleBtn.classList.toggle('active', enabled);
    toggleBtn.setAttribute('aria-pressed', String(enabled));
  }
  updateModal360Visual();
  if (enabled && !modal360.raf) {
    modal360.lastTime = performance.now();
    modal360.raf = requestAnimationFrame(tickModal360);
  }
}

export function openQuickViewModal(index = 0) {
  const backdrop = document.getElementById('quickViewBackdrop');
  if (!backdrop) return;
  modalItemIndex = wrapIndex(index, KURTHAS.length);
  modalQty = 1;
  const qtyVal = document.getElementById('modalQtyVal');
  if (qtyVal) qtyVal.textContent = '1';

  const item = KURTHAS[modalItemIndex];
  modal360.currentItem = item;
  const prof = FABRIC_PROFILES[item.weight] || FABRIC_PROFILES.medium;

  const imgEl = document.getElementById('modalImg');
  const backImgEl = document.getElementById('modalImgBack');
  imgEl.dataset.frameSrc = '';
  imgEl.src = item.image;
  imgEl.alt = item.name;
  if (backImgEl) {
    backImgEl.src = item.image;
    backImgEl.alt = `${item.name} — Back view`;
    getTailoredBackDataURL(item).then((url) => {
      if (modal360.currentItem === item) backImgEl.src = url;
    });
  }

  document.getElementById('modalFabric').textContent = item.fabric;
  document.getElementById('modalTitle').textContent = item.name;
  document.getElementById('modalPrice').textContent = item.price;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalCraft').textContent = item.craft;
  document.getElementById('modalWeight').textContent = prof.label;
  document.getElementById('modalCare').textContent = item.care;

  setModal360Active(false);

  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
}

export function closeQuickViewModal() {
  setModal360Active(false);
  const backdrop = document.getElementById('quickViewBackdrop');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
}

/** Build a reusable 3:4 product card */
export function createProductCard(item, { onRailClick, onWishChange } = {}) {
  const trueIndex = KURTHAS.indexOf(item);
  const isSaved = store.wishlist.has(item.id);
  const swatchPeers = [
    item,
    KURTHAS[(trueIndex + 1) % KURTHAS.length],
    KURTHAS[(trueIndex + 2) % KURTHAS.length],
  ];
  const swatchDotsHtml = swatchPeers
    .map(
      (p, idx) =>
        `<button class="card-swatch-dot ${idx === 0 ? 'active' : ''}" style="background:${p.color};" title="${p.name}" aria-label="View ${p.name}" data-jump-idx="${KURTHAS.indexOf(p)}"></button>`
    )
    .join('');

  const card = document.createElement('article');
  card.className = 'shop-card';
  card.innerHTML = `
    <div class="shop-visual">
      <span class="shop-badge">${item.badge}</span>
      <div class="shop-top-actions">
        <button class="mini-action-btn wish-btn ${isSaved ? 'saved' : ''}" aria-label="Save piece" title="Save">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <img src="${item.image}" alt="${item.name}" loading="lazy" />
      <div class="card-hover-bar">
        <button class="hover-add-btn">Quick View &amp; Bag</button>
        <button class="hover-rail-btn">${onRailClick ? '3D Rail' : 'View Rail'}</button>
      </div>
      <button class="mobile-card-bag-btn" aria-label="Quick add ${item.name}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
      </button>
    </div>
    <div class="shop-info">
      <h3 class="shop-name">${item.name}</h3>
      <div class="shop-price-line">
        <span class="shop-price">${item.price}</span>
        <span class="shop-fabric-tag">${item.fabric.split(' ').slice(-1)[0]}</span>
      </div>
      <div class="card-swatches">${swatchDotsHtml}</div>
    </div>
  `;

  card.querySelector('.wish-btn').addEventListener('click', () => {
    toggleWishlist(item);
    if (onWishChange) onWishChange();
  });

  card.querySelector('.hover-add-btn').addEventListener('click', () => openQuickViewModal(trueIndex));
  card.querySelector('.mobile-card-bag-btn').addEventListener('click', () => openQuickViewModal(trueIndex));
  card.querySelector('.shop-name').addEventListener('click', () => openQuickViewModal(trueIndex));

  card.querySelector('.hover-rail-btn').addEventListener('click', () => {
    if (onRailClick) onRailClick(trueIndex);
    else window.location.href = `index.html?piece=${item.id}#interactive-rack`;
  });

  card.querySelectorAll('.card-swatch-dot').forEach((dot) => {
    dot.addEventListener('click', () => openQuickViewModal(Number(dot.dataset.jumpIdx)));
  });

  return card;
}

/** Reusable Infinite Circular 9:16 Video Carousel Controller */
export function mountReelCarousel() {
  const reelStage = document.getElementById('reelStage');
  const reelDots = document.getElementById('reelDots');
  const reelPrevBtn = document.getElementById('reelPrevBtn');
  const reelNextBtn = document.getElementById('reelNextBtn');
  if (!reelStage) return null;

  const state = {
    pos: 0,
    target: 0,
    vel: 0,
    activeIdx: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartPos: 0,
    dragMoved: false,
    cards: [],
    dots: [],
  };

  reelStage.innerHTML = '';
  reelDots.innerHTML = '';

  REELS_DATA.forEach((r, idx) => {
    const garment = KURTHAS.find((k) => k.id === r.garmentId) || KURTHAS[0];
    const card = document.createElement('article');
    card.className = 'reel-card';
    card.innerHTML = `
      <div class="reel-progress-track"><div class="reel-progress-fill"></div></div>
      <video class="reel-video" src="${r.video}" muted loop playsinline preload="metadata"></video>
      <div class="reel-top-row">
        <span class="reel-platform-pill">${r.platform}</span>
        <span class="reel-views-pill">${r.views}</span>
      </div>
      <div class="reel-pause-indicator" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
      </div>
      <div class="reel-side-actions">
        <button class="reel-act-btn reel-like-btn" aria-label="Like reel" title="Like">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <button class="reel-act-btn reel-play-btn" aria-label="Play or pause reel" title="Play / Pause">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
          </svg>
        </button>
      </div>
      <div class="reel-shop-dock">
        <div class="reel-shop-info">
          <span class="reel-shop-title">${garment.name}</span>
          <span class="reel-shop-price">${garment.price}</span>
        </div>
        <button class="reel-shop-cta">Shop &rarr;</button>
      </div>
    `;

    const video = card.querySelector('.reel-video');
    const progressFill = card.querySelector('.reel-progress-fill');
    const likeBtn = card.querySelector('.reel-like-btn');
    const playBtn = card.querySelector('.reel-play-btn');
    const shopBtn = card.querySelector('.reel-shop-cta');

    video.addEventListener('timeupdate', () => {
      if (video.duration) progressFill.style.width = `${(video.currentTime / video.duration) * 100}%`;
    });

    likeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      likeBtn.classList.toggle('liked');
    });

    const togglePlay = () => {
      if (video.paused) {
        video.play().catch(() => {});
        card.classList.remove('is-paused');
      } else {
        video.pause();
        card.classList.add('is-paused');
      }
    };

    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlay();
    });

    shopBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openQuickViewModal(KURTHAS.indexOf(garment));
    });

    card.addEventListener('click', () => {
      if (state.dragMoved) return;
      if (idx === state.activeIdx) togglePlay();
      else goToReel(idx);
    });

    reelStage.appendChild(card);

    const dot = document.createElement('button');
    dot.className = 'reel-dot';
    dot.setAttribute('aria-label', `Watch ${r.title}`);
    dot.addEventListener('click', () => goToReel(idx));
    reelDots.appendChild(dot);

    state.cards.push({ card, video });
    state.dots.push(dot);
  });

  function goToReel(idx) {
    const n = REELS_DATA.length;
    const delta = shortestSignedOffset(wrapIndex(idx, n), state.pos, n);
    state.target = Math.round(state.pos + delta);
  }

  function syncActiveReel(idx, force = false) {
    const n = REELS_DATA.length;
    const safe = wrapIndex(idx, n);
    if (!force && safe === state.activeIdx) return;
    state.activeIdx = safe;
    state.cards.forEach(({ card, video }, i) => {
      const isCenter = i === safe;
      card.classList.toggle('is-center', isCenter);
      if (isCenter) {
        card.classList.remove('is-paused');
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    state.dots.forEach((d, i) => d.classList.toggle('active', i === safe));
  }

  reelStage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    state.isDragging = true;
    state.dragStartX = e.clientX;
    state.dragStartPos = state.pos;
    state.dragMoved = false;
    reelStage.classList.add('dragging');
    reelStage.setPointerCapture(e.pointerId);
  });

  reelStage.addEventListener('pointermove', (e) => {
    if (!state.isDragging) return;
    const dx = e.clientX - state.dragStartX;
    if (Math.abs(dx) > 6) state.dragMoved = true;
    const pxPerCard = window.innerWidth < 768 ? 220 : 285;
    state.pos = state.dragStartPos - dx / pxPerCard;
  });

  const endDrag = (e) => {
    if (!state.isDragging) return;
    state.isDragging = false;
    reelStage.classList.remove('dragging');
    if (e && reelStage.hasPointerCapture(e.pointerId)) reelStage.releasePointerCapture(e.pointerId);
    state.target = Math.round(state.pos);
  };

  reelStage.addEventListener('pointerup', endDrag);
  reelStage.addEventListener('pointercancel', endDrag);
  if (reelPrevBtn) reelPrevBtn.addEventListener('click', () => { state.target = Math.round(state.target) - 1; });
  if (reelNextBtn) reelNextBtn.addEventListener('click', () => { state.target = Math.round(state.target) + 1; });

  syncActiveReel(0, true);

  return {
    goToReel,
    step(dt) {
      const n = REELS_DATA.length;
      if (!state.isDragging) {
        const dist = state.target - state.pos;
        const accel = dist * 64 - state.vel * 14;
        state.vel += accel * dt;
        state.pos += state.vel * dt;
        if (Math.abs(dist) < 0.001 && Math.abs(state.vel) < 0.004) {
          state.pos = state.target;
          state.vel = 0;
        }
      }
      const nearest = wrapIndex(Math.round(state.pos), n);
      if (nearest !== state.activeIdx) syncActiveReel(nearest);

      const stepX = window.innerWidth < 768 ? 210 : 300;
      state.cards.forEach(({ card }, i) => {
        const offset = shortestSignedOffset(i, state.pos, n);
        const absOff = Math.abs(offset);
        const focus = Math.max(0, 1 - absOff);
        const smooth = focus * focus * (3 - 2 * focus);

        const x = offset * stepX;
        const scale = 0.78 + smooth * 0.22;
        const zIndex = 20 - Math.round(absOff * 5);
        const opacity = absOff > 2.25 ? 0 : Math.max(0.35, 1 - absOff * 0.34);
        const brightness = 0.72 + smooth * 0.28;

        card.style.zIndex = zIndex;
        card.style.opacity = opacity.toFixed(3);
        card.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      });
    },
  };
}

/** Initialize shared header, modal, bag drawer, wishlist badges, back-to-top & reveal */
export function initGlobalShell() {
  const siteHeader = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const openBagBtn = document.getElementById('openBagBtn');
  const mobileBagTab = document.getElementById('mobileBagTab');
  const mobileSavedTab = document.getElementById('mobileSavedTab');
  const wishlistHeaderBtn = document.getElementById('wishlistHeaderBtn');
  const closeBagDrawer = document.getElementById('closeBagDrawer');
  const bagDrawerBackdrop = document.getElementById('bagDrawerBackdrop');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const quickViewBackdrop = document.getElementById('quickViewBackdrop');
  const closeQuickView = document.getElementById('closeQuickView');
  const modalQtyMinus = document.getElementById('modalQtyMinus');
  const modalQtyPlus = document.getElementById('modalQtyPlus');
  const modalQtyVal = document.getElementById('modalQtyVal');
  const addToBagBtn = document.getElementById('addToBagBtn');

  syncWishBadges();
  renderBag();

  window.addEventListener('scroll', () => {
    if (siteHeader) siteHeader.classList.toggle('scrolled', window.scrollY > 24);
    if (backToTopBtn) backToTopBtn.classList.toggle('visible', window.scrollY > 360);
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  if (openBagBtn) openBagBtn.addEventListener('click', openBagPanel);
  if (mobileBagTab) mobileBagTab.addEventListener('click', openBagPanel);
  if (closeBagDrawer) closeBagDrawer.addEventListener('click', closeBagPanel);
  if (bagDrawerBackdrop) {
    bagDrawerBackdrop.addEventListener('click', (e) => {
      if (e.target === bagDrawerBackdrop) closeBagPanel();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (store.bag.length === 0) {
        showToast('Add a kurtha to your bag first');
        return;
      }
      openWhatsAppChat(buildBagWhatsAppMessage());
      showToast('Opening WhatsApp checkout with your selection…');
    });
  }

  const directWhatsappBtn = document.getElementById('directWhatsappBtn');
  if (directWhatsappBtn) {
    directWhatsappBtn.addEventListener('click', () => {
      const item = KURTHAS[modalItemIndex];
      if (!item) return;
      const msg = [
        'Hello GIRLWARE Atelier, I would like to book this kurtha:',
        `• ${item.name}`,
        `• Size: ${selectedSize}`,
        `• Qty: ${modalQty}`,
        `• Total: $${item.priceNum * modalQty}`,
        '',
        'Please confirm availability & fitting/delivery details.',
      ].join('\n');
      openWhatsAppChat(msg);
      showToast(`Opening WhatsApp booking for ${item.name} (${selectedSize})…`);
    });
  }

  if (wishlistHeaderBtn) {
    wishlistHeaderBtn.addEventListener('click', () => {
      if (store.wishlist.size === 0) showToast('Tap the heart on any kurtha to save');
      else window.location.href = 'shop.html?saved=1';
    });
  }

  if (mobileSavedTab) {
    mobileSavedTab.addEventListener('click', () => {
      if (store.wishlist.size === 0) showToast('Tap the heart on any kurtha to save');
      else window.location.href = 'shop.html?saved=1';
    });
  }

  if (modalQtyMinus) {
    modalQtyMinus.addEventListener('click', () => {
      modalQty = Math.max(1, modalQty - 1);
      if (modalQtyVal) modalQtyVal.textContent = String(modalQty);
    });
  }

  if (modalQtyPlus) {
    modalQtyPlus.addEventListener('click', () => {
      modalQty = Math.min(10, modalQty + 1);
      if (modalQtyVal) modalQtyVal.textContent = String(modalQty);
    });
  }

  document.querySelectorAll('.size-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.size-pill').forEach((p) => p.classList.remove('selected'));
      pill.classList.add('selected');
      selectedSize = pill.dataset.size;
    });
  });

  if (addToBagBtn) {
    addToBagBtn.addEventListener('click', () => {
      const item = KURTHAS[modalItemIndex];
      if (!item) return;
      closeQuickViewModal();
      addItemToBag(item, selectedSize, modalQty);
    });
  }

  if (closeQuickView) closeQuickView.addEventListener('click', closeQuickViewModal);

  // Quick View Modal 360° Interactive Turntable wiring
  const modal360Toggle = document.getElementById('modal360Toggle');
  const modal360Stage = document.getElementById('modal360Stage');
  if (modal360Toggle) {
    modal360Toggle.addEventListener('click', () => setModal360Active(!modal360.active));
  }
  if (modal360Stage) {
    modal360Stage.addEventListener('pointerdown', (e) => {
      if (!modal360.active) return;
      modal360.dragging = true;
      modal360.autoSpin = false;
      modal360.startX = e.clientX;
      modal360.startAngle = modal360.angle;
      modal360Stage.classList.add('dragging');
      try { modal360Stage.setPointerCapture(e.pointerId); } catch {}
    });
    modal360Stage.addEventListener('pointermove', (e) => {
      if (!modal360.dragging) return;
      const dx = e.clientX - modal360.startX;
      modal360.angle = modal360.startAngle + dx * 1.15;
      updateModal360Visual();
    });
    const endModal360Drag = (e) => {
      if (!modal360.dragging) return;
      modal360.dragging = false;
      modal360Stage.classList.remove('dragging');
      if (e) {
        try {
          if (modal360Stage.hasPointerCapture(e.pointerId)) modal360Stage.releasePointerCapture(e.pointerId);
        } catch {}
      }
    };
    modal360Stage.addEventListener('pointerup', endModal360Drag);
    modal360Stage.addEventListener('pointercancel', endModal360Drag);
  }
  if (quickViewBackdrop) {
    quickViewBackdrop.addEventListener('click', (e) => {
      if (e.target === quickViewBackdrop) closeQuickViewModal();
    });
  }

  document.querySelectorAll('[data-open-garment]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = KURTHAS.findIndex((k) => k.id === btn.dataset.openGarment);
      if (idx !== -1) openQuickViewModal(idx);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickViewModal();
      closeBagPanel();
    }
  });

  // Smooth scroll reveal + staggered child choreography across all sections
  const staggerSelector = [
    '.section-head',
    '.cat-panel',
    '.shop-card',
    '.why-card',
    '.about-photo-frame',
    '.about-stats-bar',
    '.occasion-tile',
    '.review-card',
    '.visit-map-wrap',
    '.visit-contact-card',
    '.process-step',
    '.reel-mini-tile',
    '.inquiry-card',
    '.faq-item',
  ].join(', ');

  document.querySelectorAll('.reveal').forEach((sec) => {
    const kids = sec.querySelectorAll(staggerSelector);
    kids.forEach((child, idx) => {
      child.classList.add('stagger-item');
      child.style.setProperty('--stagger-delay', `${Math.min(idx, 7) * 55}ms`);
    });
  });

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));
}
