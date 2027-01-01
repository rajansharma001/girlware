import {
  KURTHAS,
  REELS_DATA,
  store,
  showToast,
  openQuickViewModal,
  createProductCard,
  mountReelCarousel,
  initGlobalShell,
  openWhatsAppChat,
} from './shared.js';

/* ============================================================================
   GIRLWARE — Inner Pages Controller (shop.html · reels.html · about.html · contact.html)
   ============================================================================ */

initGlobalShell();

// ============================================================================
// 1. Dedicated Shop Page (shop.html)
// ============================================================================
const shopCatalogGrid = document.getElementById('shopCatalogGrid');
if (shopCatalogGrid) {
  const params = new URLSearchParams(window.location.search);
  const state = {
    category: params.get('cat') || 'All',
    weight: params.get('weight') || 'all',
    price: 'all',
    savedOnly: params.get('saved') === '1',
    search: '',
    sort: 'featured',
    page: 1,
    perPage: 8,
  };

  const tabsEl = document.getElementById('shopFilterTabs');
  const searchEl = document.getElementById('shopSearchInput');
  const weightEl = document.getElementById('shopWeightSelect');
  const priceEl = document.getElementById('shopPriceSelect');
  const sortEl = document.getElementById('shopSortSelect');
  const savedToggleBtn = document.getElementById('shopSavedToggle');
  const countLabel = document.getElementById('shopResultsCount');
  const resetBtn = document.getElementById('shopResetBtn');
  const emptyBox = document.getElementById('shopEmptyBox');
  const emptyResetBtn = document.getElementById('shopEmptyResetBtn');
  const paginationEl = document.getElementById('shopPaginationBar');

  if (weightEl && state.weight !== 'all') weightEl.value = state.weight;

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    let list = KURTHAS.filter((item) => {
      if (state.category !== 'All' && item.category !== state.category) return false;
      if (state.weight !== 'all' && item.weight !== state.weight) return false;
      if (state.savedOnly && !store.wishlist.has(item.id)) return false;
      if (state.price === 'under-130' && item.priceNum >= 130) return false;
      if (state.price === '130-150' && (item.priceNum < 130 || item.priceNum > 150)) return false;
      if (state.price === '150-plus' && item.priceNum <= 150) return false;
      if (q) {
        const hay = `${item.name} ${item.fabric} ${item.craft} ${item.category} ${item.badge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') list = [...list].sort((a, b) => a.priceNum - b.priceNum);
    else if (state.sort === 'price-desc') list = [...list].sort((a, b) => b.priceNum - a.priceNum);
    else if (state.sort === 'name-asc') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  function renderShop() {
    const filtered = getFiltered();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.page > totalPages) state.page = totalPages;

    const startIdx = (state.page - 1) * state.perPage;
    const pageItems = filtered.slice(startIdx, startIdx + state.perPage);

    if (tabsEl) {
      tabsEl.querySelectorAll('.filter-tab').forEach((t) => {
        t.classList.toggle('active', t.dataset.cat === state.category);
      });
    }
    if (savedToggleBtn) {
      savedToggleBtn.classList.toggle('active', state.savedOnly);
      savedToggleBtn.setAttribute('aria-pressed', String(state.savedOnly));
    }

    const isFiltered =
      state.category !== 'All' ||
      state.weight !== 'all' ||
      state.price !== 'all' ||
      state.savedOnly ||
      state.search.trim() !== '' ||
      state.sort !== 'featured';
    if (resetBtn) resetBtn.hidden = !isFiltered;

    if (total === 0) {
      if (countLabel) countLabel.textContent = '0 pieces';
      shopCatalogGrid.innerHTML = '';
      if (emptyBox) emptyBox.hidden = false;
      if (paginationEl) paginationEl.innerHTML = '';
      return;
    }

    if (emptyBox) emptyBox.hidden = true;
    if (countLabel) {
      countLabel.textContent = `Showing ${startIdx + 1}–${Math.min(total, startIdx + pageItems.length)} of ${total}`;
    }

    shopCatalogGrid.innerHTML = '';
    pageItems.forEach((item) => {
      const card = createProductCard(item, {
        onWishChange: () => renderShop(),
      });
      shopCatalogGrid.appendChild(card);
    });

    if (paginationEl) {
      paginationEl.innerHTML = '';
      if (totalPages > 1) {
        for (let p = 1; p <= totalPages; p++) {
          const btn = document.createElement('button');
          btn.className = `page-btn ${p === state.page ? 'active' : ''}`;
          btn.textContent = String(p);
          btn.addEventListener('click', () => {
            state.page = p;
            renderShop();
            window.scrollTo({ top: 120, behavior: 'smooth' });
          });
          paginationEl.appendChild(btn);
        }
      }
    }
  }

  function resetShop() {
    state.category = 'All';
    state.weight = 'all';
    state.price = 'all';
    state.savedOnly = false;
    state.search = '';
    state.sort = 'featured';
    state.page = 1;
    if (searchEl) searchEl.value = '';
    if (weightEl) weightEl.value = 'all';
    if (priceEl) priceEl.value = 'all';
    if (sortEl) sortEl.value = 'featured';
    renderShop();
  }

  if (tabsEl) {
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-tab');
      if (!btn) return;
      state.category = btn.dataset.cat;
      state.page = 1;
      renderShop();
    });
  }
  if (searchEl) searchEl.addEventListener('input', () => { state.search = searchEl.value; state.page = 1; renderShop(); });
  if (weightEl) weightEl.addEventListener('change', () => { state.weight = weightEl.value; state.page = 1; renderShop(); });
  if (priceEl) priceEl.addEventListener('change', () => { state.price = priceEl.value; state.page = 1; renderShop(); });
  if (sortEl) sortEl.addEventListener('change', () => { state.sort = sortEl.value; state.page = 1; renderShop(); });
  if (savedToggleBtn) {
    savedToggleBtn.addEventListener('click', () => {
      state.savedOnly = !state.savedOnly;
      state.page = 1;
      renderShop();
    });
  }
  if (resetBtn) resetBtn.addEventListener('click', resetShop);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetShop);

  renderShop();
}

// ============================================================================
// 2. Dedicated Style Reels Page (reels.html)
// ============================================================================
const reelStageEl = document.getElementById('reelStage');
if (reelStageEl) {
  const reelCtrl = mountReelCarousel();
  let lastT = performance.now();
  function loopReels(now) {
    requestAnimationFrame(loopReels);
    const dt = Math.min(0.025, Math.max(0.004, (now - lastT) / 1000));
    lastT = now;
    if (reelCtrl) reelCtrl.step(dt);
  }
  requestAnimationFrame(loopReels);

  const reelsGridAll = document.getElementById('reelsGridAll');
  const reelsPlatformTabs = document.getElementById('reelsPlatformTabs');
  let activePlatform = 'All';

  function renderAllReelsGrid() {
    if (!reelsGridAll) return;
    reelsGridAll.innerHTML = '';

    REELS_DATA.forEach((r, idx) => {
      if (activePlatform !== 'All' && r.platformKey !== activePlatform) return;
      const garment = KURTHAS.find((k) => k.id === r.garmentId) || KURTHAS[0];
      const tile = document.createElement('button');
      tile.className = 'reel-mini-tile';
      tile.innerHTML = `
        <video src="${r.video}" muted loop playsinline preload="metadata"></video>
        <div class="reel-top-row">
          <span class="reel-platform-pill">${r.platform}</span>
          <span class="reel-views-pill">${r.views}</span>
        </div>
        <div class="reel-mini-foot">
          <strong>${r.title}</strong>
          <span>${garment.price} · Tap to spotlight</span>
        </div>
      `;

      const vid = tile.querySelector('video');
      tile.addEventListener('pointerenter', () => vid.play().catch(() => {}));
      tile.addEventListener('pointerleave', () => vid.pause());
      tile.addEventListener('click', () => {
        if (reelCtrl) reelCtrl.goToReel(idx);
        document.getElementById('reelSpotlightSection')?.scrollIntoView({ behavior: 'smooth' });
      });

      reelsGridAll.appendChild(tile);
    });
  }

  if (reelsPlatformTabs) {
    reelsPlatformTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-tab');
      if (!btn) return;
      activePlatform = btn.dataset.platform;
      reelsPlatformTabs.querySelectorAll('.filter-tab').forEach((t) => {
        t.classList.toggle('active', t === btn);
      });
      renderAllReelsGrid();
    });
  }

  renderAllReelsGrid();
}

// ============================================================================
// 3. Dedicated Contact & Boutique Appointment Booking via WhatsApp (contact.html)
// ============================================================================
const contactForm = document.getElementById('contactInquiryForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const guest = document.getElementById('inquiryName')?.value?.trim() || 'Guest';
    const email = document.getElementById('inquiryEmail')?.value?.trim() || '';
    const phone = document.getElementById('inquiryPhone')?.value?.trim() || '';
    const topicEl = document.getElementById('inquiryTopic');
    const topic = topicEl?.options?.[topicEl.selectedIndex]?.text || 'Boutique Fitting';
    const note = document.getElementById('inquiryMsg')?.value?.trim() || '';

    const msg = [
      'Hello GIRLWARE Concierge, I would like to book:',
      `• Service: ${topic}`,
      `• Name: ${guest}`,
      email ? `• Email: ${email}` : null,
      phone ? `• Phone: ${phone}` : null,
      note ? `• Details: ${note}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    openWhatsAppChat(msg);
    showToast(`Opening WhatsApp to confirm your booking, ${guest}…`);
    contactForm.reset();
  });
}

// Ensure quick view triggers work smoothly on any sub-page
document.querySelectorAll('[data-open-garment]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = KURTHAS.findIndex((k) => k.id === btn.dataset.openGarment);
    if (idx !== -1) openQuickViewModal(idx);
  });
});
