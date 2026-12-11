/**
 * HISTORELA — BOOKS AND TOYS
 * Native Interactions & Interactive Behaviors
 */

import { PRODUCTS, CATEGORIES, BRAND_VALUES } from './products.js';

const WHATSAPP_PHONE = '573223610372';
const formatCOP = value => new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0
}).format(value);

// Application State
export const state = {
  cart: [
    {
      productId: 'mariela-01',
      quantity: 1
    }
  ],
  selectedCategory: 'all',
  quizSelections: {
    mood: 'contemplative',
    genre: 'fiction',
    pace: 'reflective',
    format: 'hardcover'
  },
  modalProduct: null,
  catalogSearchQuery: '',
  isCartOpen: false,
  isSearchOpen: false
};

// DOM Elements cache (populated on init)
let elements = {};
let scrollObserver;

/**
 * Initialize interactions
 */
export function initInteractions() {
  cacheElements();
  setupScrollListener();
  setupTrendingCarousel();
  setupCategoriesFilter();
  setupQuiz();
  setupModals();
  setupCartDrawer();
  setupSearch();
  setupForms();
  initAboutInteractiveBook();
  setupBookParallax();
  renderTrendingBooks();
  renderCategoryCards();
  renderCatalogBooks();
  setupIntersectionObserver();
  updateCartUI();
  calculateQuizRecommendation();
}

/**
 * Cache recurring DOM elements
 */
function cacheElements() {
  elements = {
    header: document.querySelector('.site-header'),
    mobileToggle: document.querySelector('.mobile-toggle'),
    navLinks: document.querySelector('.nav-links'),
    trendingContainer: document.getElementById('trending-container'),
    trendingPrevBtn: document.getElementById('trending-prev'),
    trendingNextBtn: document.getElementById('trending-next'),
    categoryTabsContainer: document.getElementById('category-tabs'),
    catalogSearchInput: document.getElementById('catalog-search-input'),
    categoryCardsContainer: document.getElementById('category-cards'),
    catalogGrid: document.getElementById('catalog-grid'),
    cartBtn: document.getElementById('cart-toggle-btn'),
    cartBadge: document.getElementById('cart-badge'),
    cartDrawerBackdrop: document.getElementById('cart-drawer-backdrop'),
    cartCloseBtn: document.getElementById('cart-close-btn'),
    cartItemsList: document.getElementById('cart-items-list'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    cartShippingMeter: document.getElementById('shipping-meter-fill'),
    cartShippingText: document.getElementById('shipping-meter-text'),
    cartCheckoutBtn: document.getElementById('cart-checkout-btn'),
    searchBtn: document.getElementById('search-toggle-btn'),
    searchBackdrop: document.getElementById('search-backdrop'),
    searchInput: document.getElementById('search-input'),
    searchResults: document.getElementById('search-results'),
    searchCloseBtn: document.getElementById('search-close-btn'),
    productModalBackdrop: document.getElementById('product-modal-backdrop'),
    productModalDialog: document.getElementById('product-modal-dialog'),
    productModalCloseBtn: document.getElementById('modal-close-btn'),
    toast: document.getElementById('toast-notification')
  };
}

function openWhatsAppChat(message) {
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Header scroll state
 */
function setupScrollListener() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      elements.header?.classList.add('scrolled');
    } else {
      elements.header?.classList.remove('scrolled');
    }
  }, { passive: true });

  const closeMobileMenu = () => {
    elements.navLinks?.classList.remove('open');
    elements.mobileToggle?.classList.remove('active');
    elements.mobileToggle?.setAttribute('aria-expanded', 'false');
    elements.mobileToggle?.setAttribute('aria-label', 'Abrir menú de navegación');
  };

  // Mobile menu toggle
  elements.mobileToggle?.addEventListener('click', () => {
    const isOpen = elements.navLinks?.classList.toggle('open') === true;
    elements.mobileToggle?.classList.toggle('active', isOpen);
    elements.mobileToggle?.setAttribute('aria-expanded', String(isOpen));
    elements.mobileToggle?.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
  });

  // Close mobile menu when clicking link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMobileMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1200) closeMobileMenu();
  });
}

/**
 * Intersection Observer for subtle editorial fade entrances
 */
function setupIntersectionObserver() {
  const targets = document.querySelectorAll(
    '.animate-on-scroll, .hero-content, .hero-visual-frame, .section-header-block, ' +
    '.new-releases-split > *, .quiz-card-wrapper, .contact-layout > *, ' +
    '.footer-top-grid > *, .book-card, .category-editorial-card'
  );
  targets.forEach(target => target.classList.add('animate-on-scroll'));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    targets.forEach(target => target.classList.add('fade-in-active'));
    return;
  }

  if (!scrollObserver) {
    scrollObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-active');
          scrollObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.1 });
  }

  targets.forEach(target => {
    if (!target.classList.contains('fade-in-active')) scrollObserver.observe(target);
  });
}

function getScrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

function setupBookParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || !(event.target instanceof Element)) return;

    const cover = event.target.closest('[data-book-parallax]');
    if (!cover) return;

    const bounds = cover.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    cover.style.setProperty('--book-tilt-x', `${-vertical * 8}deg`);
    cover.style.setProperty('--book-tilt-y', `${horizontal * 10}deg`);
  }, { passive: true });

  document.addEventListener('pointerout', event => {
    if (!(event.target instanceof Element)) return;

    const cover = event.target.closest('[data-book-parallax]');
    if (cover && !cover.contains(event.relatedTarget)) {
      cover.style.setProperty('--book-tilt-x', '0deg');
      cover.style.setProperty('--book-tilt-y', '0deg');
    }
  });
}

/**
 * Render Trending Books in horizontal scroll carousel
 */
export function renderTrendingBooks() {
  if (!elements.trendingContainer) return;

  const trendingItems = PRODUCTS.filter(p => p.isTrending);

  elements.trendingContainer.innerHTML = trendingItems.map(product => `
    <article class="book-card" data-product-id="${product.id}">
      <div class="book-card-image-wrap">
        <span class="book-card-badge ${product.isTrending ? 'terracotta' : 'gold'}">${product.badge}</span>
        <div class="book-cover-mockup" data-book-parallax style="background-color: ${product.accentColor};" onclick="window.historela.openProductModal('${product.id}')">
          <img src="${product.image}" alt="${product.title}" loading="lazy" referrerpolicy="no-referrer" />
        </div>
      </div>
      <div class="book-card-body">
        <span class="book-card-category">${product.categoryName}</span>
        <h4 class="book-card-title" onclick="window.historela.openProductModal('${product.id}')">${product.title}</h4>
        <div class="book-card-author">De ${product.author}</div>
        <div class="book-card-footer">
          <div class="book-card-price-group">
            <span class="book-card-price">${product.price === null ? 'Consultar' : formatCOP(product.price)}</span>
            ${product.originalPrice ? `<span class="book-card-original-price">${formatCOP(product.originalPrice)}</span>` : ''}
          </div>
          ${product.price === null ? '' : `<button class="btn-card-add" title="Añadir a la bolsa" aria-label="Añadir ${product.title} a la bolsa" onclick="window.historela.addToCart('${product.id}')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </button>`}
        </div>
      </div>
    </article>
  `).join('');
}

/**
 * Trending Carousel Controls
 */
function setupTrendingCarousel() {
  elements.trendingPrevBtn?.addEventListener('click', () => {
    if (elements.trendingContainer) {
      elements.trendingContainer.scrollBy({ left: -360, behavior: getScrollBehavior() });
    }
  });

  elements.trendingNextBtn?.addEventListener('click', () => {
    if (elements.trendingContainer) {
      elements.trendingContainer.scrollBy({ left: 360, behavior: getScrollBehavior() });
    }
  });
}

/**
 * Render Literary Categories & Bento cards
 */
export function renderCategoryCards() {
  if (!elements.categoryCardsContainer) return;

  const displayCats = CATEGORIES.filter(c => c.id !== 'all' && c.count > 0).slice(0, 6);

  elements.categoryCardsContainer.innerHTML = displayCats.map(cat => `
    <div class="category-editorial-card" onclick="window.historela.selectCategory('${cat.id}')">
      <div>
        <div class="category-card-count">${cat.count} títulos seleccionados</div>
        <h3 class="category-card-name">${cat.name}</h3>
        <p class="category-card-desc">${cat.description}</p>
      </div>
      <div class="category-card-arrow">
        Explorar colección
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </div>
    </div>
  `).join('');
  setupIntersectionObserver();
}

/**
 * Setup category filter tabs
 */
function setupCategoriesFilter() {
  if (!elements.categoryTabsContainer) return;

  elements.categoryTabsContainer.innerHTML = CATEGORIES.filter(cat => cat.id === 'all' || cat.count > 0).map(cat => `
    <button class="category-tab-btn ${cat.id === state.selectedCategory ? 'active' : ''}" data-cat-id="${cat.id}">
      ${cat.name} (${cat.count})
    </button>
  `).join('');

  elements.categoryTabsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.category-tab-btn');
    if (btn) {
      const catId = btn.getAttribute('data-cat-id');
      selectCategory(catId);
    }
  });

  elements.catalogSearchInput?.addEventListener('input', (e) => {
    state.catalogSearchQuery = e.target.value.trim().toLowerCase();
    renderCatalogBooks();
  });
}

export function selectCategory(catId) {
  state.selectedCategory = catId;
  document.querySelectorAll('.category-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-cat-id') === catId);
  });
  renderCatalogBooks();

  // Scroll smoothly to catalog section if triggered from category card
  const catalogSection = document.getElementById('catalog');
  if (catalogSection) {
    catalogSection.scrollIntoView({ behavior: getScrollBehavior() });
  }
}

/**
 * Render Catalog Books based on selected category
 */
export function renderCatalogBooks() {
  if (!elements.catalogGrid) return;

  let filtered = state.selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === state.selectedCategory);

  if (state.catalogSearchQuery) {
    filtered = filtered.filter(product =>
      product.title.toLowerCase().includes(state.catalogSearchQuery) ||
      product.author.toLowerCase().includes(state.catalogSearchQuery)
    );
  }

  if (filtered.length === 0) {
    elements.catalogGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
        <h3 style="font-family: var(--font-h1); font-size: 1.8rem; margin-bottom: 0.5rem;">No encontramos ediciones en esta sección.</h3>
        <p style="color: #64748b;">Elige otra categoría o consulta todos los títulos disponibles.</p>
        <button class="cta-btn cta-secondary" style="margin-top: 1.5rem;" onclick="window.historela.selectCategory('all')">
          Ver todos los títulos
        </button>
      </div>
    `;
    return;
  }

  elements.catalogGrid.innerHTML = filtered.map(product => `
    <article class="book-card" data-product-id="${product.id}">
      <div class="book-card-image-wrap">
        <span class="book-card-badge ${product.isTrending ? 'terracotta' : 'gold'}">${product.badge}</span>
        <div class="book-cover-mockup" data-book-parallax style="background-color: ${product.accentColor};" onclick="window.historela.openProductModal('${product.id}')">
          <img src="${product.image}" alt="${product.title}" loading="lazy" referrerpolicy="no-referrer" />
        </div>
      </div>
      <div class="book-card-body">
        <span class="book-card-category">${product.categoryName}</span>
        <h4 class="book-card-title" onclick="window.historela.openProductModal('${product.id}')">${product.title}</h4>
        <div class="book-card-author">De ${product.author}</div>
        <div class="book-card-footer">
          <div class="book-card-price-group">
            <span class="book-card-price">${product.price === null ? 'Consultar' : formatCOP(product.price)}</span>
            ${product.originalPrice ? `<span class="book-card-original-price">${formatCOP(product.originalPrice)}</span>` : ''}
          </div>
          <div style="display: flex; gap: 0.5rem;">
            <button class="cta-btn cta-secondary" style="padding: 0.5rem 0.85rem; font-size: 0.75rem;" onclick="window.historela.openProductModal('${product.id}')">
              Ver detalles
            </button>
            ${product.price === null ? '' : `<button class="btn-card-add" title="Añadir a la bolsa" aria-label="Añadir ${product.title} a la bolsa" onclick="window.historela.addToCart('${product.id}')">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
            </button>`}
          </div>
        </div>
      </div>
    </article>
  `).join('');
  setupIntersectionObserver();
}

/**
 * Personalized Recommendations Discovery Quiz
 */
function setupQuiz() {
  document.querySelectorAll('.quiz-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-group');
      const val = btn.getAttribute('data-val');

      // Update state
      state.quizSelections[group] = val;

      // Update UI selection within group
      document.querySelectorAll(`.quiz-option-btn[data-group="${group}"]`).forEach(b => {
        b.classList.toggle('selected', b === btn);
      });

      calculateQuizRecommendation();
    });
  });
}

function calculateQuizRecommendation() {
  const resultBox = document.getElementById('quiz-result-box');
  if (!resultBox) return;

  const { mood, genre } = state.quizSelections;

  // Find best match or fallback to top match
  let match = PRODUCTS.find(p => p.category === genre || p.matchTags?.mood === mood);
  if (!match) match = PRODUCTS[0];

  resultBox.innerHTML = `
    <div class="recommendation-match-card">
      <div class="book-cover-mockup" data-book-parallax style="background-color: ${match.accentColor}; width: 140px; height: 200px; margin: 0 auto;" onclick="window.historela.openProductModal('${match.id}')">
        <img src="${match.image}" alt="${match.title}" referrerpolicy="no-referrer" />
      </div>
      <div>
        <div style="font-family: var(--font-ui); font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-gold); margin-bottom: 0.35rem;">
          98% de afinidad literaria
        </div>
        <h3 style="font-family: var(--font-h1); font-size: 1.85rem; color: var(--color-bone); line-height: 1.15; margin-bottom: 0.35rem;">
          ${match.title}
        </h3>
        <div style="font-size: 0.85rem; color: rgba(250, 245, 234, 0.75); margin-bottom: 0.85rem;">
          De ${match.author} · ${match.categoryName}
        </div>
        <p style="font-size: 0.9rem; color: rgba(250, 245, 234, 0.9); line-height: 1.6; margin-bottom: 1.25rem;">
          ${match.synopsis || `Portada seleccionada de ${match.author}. Consulta los detalles de esta edición en HISTORELA.`}
        </p>
        <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;">
          ${match.price === null ? '<span>Consultar precio en tienda</span>' : `<button class="cta-btn cta-gold" onclick="window.historela.addToCart('${match.id}')">Añadir a la bolsa · ${formatCOP(match.price)}</button>`}
          <button class="cta-btn cta-secondary" style="border-color: rgba(250,245,234,0.4); color: var(--color-bone);" onclick="window.historela.openProductModal('${match.id}')">
            Ver portada
          </button>
        </div>
      </div>
    </div>
  `;
}

/**
 * Product Detail Modal
 */
function setupModals() {
  elements.productModalCloseBtn?.addEventListener('click', closeProductModal);
  elements.productModalBackdrop?.addEventListener('click', (e) => {
    if (e.target === elements.productModalBackdrop) {
      closeProductModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCartDrawer();
      closeSearch();
    }
  });
}

export function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product || !elements.productModalDialog) return;

  state.modalProduct = product;
  const isPriced = typeof product.price === 'number';
  const priceLabel = isPriced ? formatCOP(product.price) : 'Consultar en tienda';
  const originalPrice = product.originalPrice
    ? `<span class="book-card-original-price" style="font-size: 1.1rem;">${formatCOP(product.originalPrice)}</span>`
    : '';
  const details = product.synopsis
    || 'Una invitación a descubrir esta obra y las ideas que la hacen perdurar.';
  const quote = product.quote
    ? `<blockquote class="modal-book-quote">${product.quote}</blockquote>`
    : '';
  const specs = product.specs
    ? `<div class="modal-specs-table">
        ${Object.entries(product.specs).filter(([, value]) => value).map(([label, value]) => `
          <div class="meta-field">
            <span class="meta-field-label">${label}</span>
            <span class="meta-field-val">${value}</span>
          </div>
        `).join('')}
      </div>`
    : '';
  const purchaseControls = `<div class="modal-quantity-row">
        <div class="quantity-stepper">
          <button onclick="window.historela.adjustModalQuantity(-1)" aria-label="Reducir cantidad">−</button>
          <span id="modal-qty">1</span>
          <button onclick="window.historela.adjustModalQuantity(1)" aria-label="Aumentar cantidad">+</button>
        </div>
        <button class="cta-btn cta-primary" type="button" style="flex-grow: 1;" onclick="window.historela.addModalProductToCart()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span>Agregar a la bolsa</span>
        </button>
      </div>`;

  elements.productModalDialog.innerHTML = `
    <button class="modal-close-btn" id="modal-close-btn" onclick="window.historela.closeProductModal()" aria-label="Cerrar ventana">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
    <div class="modal-content-grid">
      <div class="modal-gallery">
        <div class="modal-cover-frame" data-book-parallax style="background-color: ${product.accentColor};">
          <img src="${product.image}" alt="${product.title}" referrerpolicy="no-referrer" />
        </div>
      </div>
      <div class="modal-info-panel">
        <span class="metadata-tag gold">${product.categoryName}</span>
        <h2 class="modal-title">${product.title}</h2>
        <div class="modal-author">Por ${product.author}</div>
        
        <div class="modal-price-row">
          <span class="modal-price">${priceLabel}</span>
          ${originalPrice}
        </div>

        <p class="modal-book-description">${details}</p>
        ${quote}
        ${specs}
        ${purchaseControls}

        <div class="modal-shipping-note">Envío gratis a partir de ${formatCOP(100000)}</div>
      </div>
    </div>
  `;

  elements.productModalBackdrop?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

export function adjustModalQuantity(delta) {
  const qtyEl = document.getElementById('modal-qty');
  if (!qtyEl) return;
  let current = parseInt(qtyEl.textContent, 10) || 1;
  current = Math.max(1, Math.min(10, current + delta));
  qtyEl.textContent = current;
}

export function addModalProductToCart() {
  if (!state.modalProduct) {
    showToast('No se pudo identificar el libro seleccionado.');
    return;
  }
  const qtyEl = document.getElementById('modal-qty');
  const quantity = Math.max(1, parseInt(qtyEl?.textContent ?? '1', 10) || 1);
  addToCart(state.modalProduct.id, quantity);
  closeProductModal();
  openCartDrawer();
}

export function closeProductModal() {
  elements.productModalBackdrop?.classList.remove('open');
  document.body.style.overflow = '';
}

/**
 * Shopping Cart Management
 */
function setupCartDrawer() {
  elements.cartBtn?.addEventListener('click', openCartDrawer);
  elements.cartCloseBtn?.addEventListener('click', closeCartDrawer);
  elements.cartDrawerBackdrop?.addEventListener('click', (e) => {
    if (e.target === elements.cartDrawerBackdrop) {
      closeCartDrawer();
    }
  });

  elements.cartCheckoutBtn?.addEventListener('click', continueCartPurchaseViaWhatsApp);
}

export function continueCartPurchaseViaWhatsApp() {
  if (state.cart.length === 0) {
    showToast('Añade libros a tu bolsa antes de continuar.');
    return;
  }

  const cartDetails = state.cart.map(item => {
    const product = PRODUCTS.find(candidate => candidate.id === item.productId);
    if (!product) return null;

    return {
      quantity: item.quantity,
      product
    };
  });

  if (cartDetails.some(item => item === null)) {
    showToast('No pudimos preparar el pedido. Revisa los libros de tu bolsa.');
    return;
  }

  const lines = [
    'Hola, me gustaría realizar mi compra con estos productos:',
    '',
    ...cartDetails.map(({ product, quantity }) =>
      `- ${product.title} (cantidad: ${quantity}) — ${formatCOP(product.price * quantity)}`
    ),
    '',
    `Subtotal: ${formatCOP(cartDetails.reduce((total, { product, quantity }) => total + (product.price * quantity), 0))}`
  ];

  openWhatsAppChat(lines.join('\n'));
}

export function openCartDrawer() {
  state.isCartOpen = true;
  elements.cartDrawerBackdrop?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

export function closeCartDrawer() {
  state.isCartOpen = false;
  elements.cartDrawerBackdrop?.classList.remove('open');
  document.body.style.overflow = '';
}

export function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) {
    showToast('No encontramos este libro en el catálogo.');
    return;
  }

  const existing = state.cart.find(item => item.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({ productId, quantity });
  }

  showToast(`Añadimos «${product?.title}» a tu bolsa de lectura.`);
  updateCartUI();
}

export function updateCartQuantity(productId, delta) {
  const itemIndex = state.cart.findIndex(i => i.productId === productId);
  if (itemIndex === -1) return;

  state.cart[itemIndex].quantity += delta;
  if (state.cart[itemIndex].quantity <= 0) {
    state.cart.splice(itemIndex, 1);
  }

  updateCartUI();
}

export function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.productId !== productId);
  updateCartUI();
}

export function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  if (elements.cartBadge) {
    elements.cartBadge.textContent = totalCount;
    elements.cartBadge.style.display = totalCount > 0 ? 'flex' : 'none';
  }

  let subtotal = 0;
  let hasUnpricedItems = false;

  if (elements.cartItemsList) {
    if (state.cart.length === 0) {
      elements.cartItemsList.innerHTML = `
        <div style="text-align: center; padding: 4rem 1rem; color: #64748b;">
          <svg style="margin: 0 auto 1rem auto; opacity: 0.4;" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <p style="font-family: var(--font-h1); font-size: 1.3rem; margin-bottom: 0.4rem; color: var(--color-navy);">Tu bolsa está vacía.</p>
          <p style="font-size: 0.85rem;">Descubre novedades y clásicos inolvidables.</p>
        </div>
      `;
    } else {
      elements.cartItemsList.innerHTML = state.cart.map(item => {
        const product = PRODUCTS.find(p => p.id === item.productId);
        if (!product) return '';
        const hasPrice = typeof product.price === 'number';
        const itemTotal = hasPrice ? product.price * item.quantity : null;
        if (hasPrice) {
          subtotal += itemTotal;
        } else {
          hasUnpricedItems = true;
        }

        return `
          <div class="cart-item">
            <img class="cart-item-img" src="${product.image}" alt="${product.title}" referrerpolicy="no-referrer" />
            <div>
              <h5 class="cart-item-title">${product.title}</h5>
              <div class="cart-item-author">${product.author}</div>
              <div class="cart-item-price">${hasPrice ? formatCOP(itemTotal) : 'Consultar'}</div>
              <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
                <div class="quantity-stepper" style="transform: scale(0.85); transform-origin: left center;">
                  <button onclick="window.historela.updateCartQuantity('${product.id}', -1)">−</button>
                  <span>${item.quantity}</span>
                  <button onclick="window.historela.updateCartQuantity('${product.id}', 1)">+</button>
                </div>
              </div>
            </div>
            <button onclick="window.historela.removeFromCart('${product.id}')" style="color: #94a3b8; padding: 0.5rem;" title="Quitar" aria-label="Quitar ${product.title} de la bolsa">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        `;
      }).join('');
    }
  }

  if (elements.cartSubtotal) {
    elements.cartSubtotal.textContent = hasUnpricedItems ? 'Por consultar' : formatCOP(subtotal);
  }

  // Free shipping meter (Threshold: COP 100.000)
  const threshold = 100000;
  const progress = hasUnpricedItems ? 0 : Math.min(100, (subtotal / threshold) * 100);

  if (elements.cartShippingMeter) {
    elements.cartShippingMeter.style.width = `${progress}%`;
  }

  if (elements.cartShippingText) {
    if (hasUnpricedItems) {
      elements.cartShippingText.textContent = 'Precio final y envío se confirmarán al continuar tu compra.';
    } else if (subtotal >= threshold) {
      elements.cartShippingText.innerHTML = `¡<strong>Envío exprés gratis</strong> desbloqueado!`;
    } else {
      const remaining = threshold - subtotal;
      elements.cartShippingText.innerHTML = `Añade <strong>${formatCOP(remaining)}</strong> más para obtener envío gratis.`;
    }
  }
}

/**
 * Live Search Modal
 */
function setupSearch() {
  elements.searchBtn?.addEventListener('click', openSearch);
  elements.searchCloseBtn?.addEventListener('click', closeSearch);
  elements.searchBackdrop?.addEventListener('click', (e) => {
    if (e.target === elements.searchBackdrop) {
      closeSearch();
    }
  });

  elements.searchInput?.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    handleSearch(query);
  });
}

export function openSearch() {
  state.isSearchOpen = true;
  elements.searchBackdrop?.classList.add('open');
  elements.searchInput?.focus();
  document.body.style.overflow = 'hidden';
  handleSearch('');
}

export function closeSearch() {
  state.isSearchOpen = false;
  elements.searchBackdrop?.classList.remove('open');
  document.body.style.overflow = '';
}

function handleSearch(query) {
  if (!elements.searchResults) return;

  const matches = query === ''
    ? PRODUCTS.slice(0, 5)
    : PRODUCTS.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.author.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query) ||
        p.publisher?.toLowerCase().includes(query)
      );

  if (matches.length === 0) {
    elements.searchResults.innerHTML = `
      <div style="padding: 2rem; text-align: center; color: #64748b;">
        No encontramos títulos para «${query}». Prueba con un autor o un género literario.
      </div>
    `;
    return;
  }

  elements.searchResults.innerHTML = matches.map(p => `
    <div class="search-result-row" onclick="window.historela.openProductModal('${p.id}'); window.historela.closeSearch();">
      <img src="${p.image}" alt="${p.title}" style="width: 42px; height: 58px; object-fit: cover; border-radius: 2px;" referrerpolicy="no-referrer" />
      <div style="flex-grow: 1;">
        <h6 style="font-family: var(--font-h1); font-size: 1.1rem; color: var(--color-navy); margin-bottom: 2px;">${p.title}</h6>
        <div style="font-size: 0.78rem; color: var(--color-turquoise);">${p.author} · ${p.categoryName}</div>
      </div>
      <div style="font-family: var(--font-h1); font-size: 1.15rem; font-weight: 700; color: var(--color-navy);">
        ${p.price === null ? 'Consultar' : formatCOP(p.price)}
      </div>
    </div>
  `).join('');
}

/**
 * Toast Notification Helper
 */
export function showToast(message) {
  if (!elements.toast) return;
  elements.toast.textContent = message;
  elements.toast.classList.add('show');

  setTimeout(() => {
    elements.toast?.classList.remove('show');
  }, 3200);
}

/**
 * Newsletter & Contact Forms
 */
function setupForms() {
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input && input.value) {
      showToast(`¡Gracias! Recibirás nuestras novedades literarias en ${input.value}.`);
      input.value = '';
    }
  });

  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Enviamos tu mensaje a nuestro equipo de atención literaria.');
    e.target.reset();
  });
}

/* ==========================================================================
   HISTORELA - LIBRO INTERACTIVO SOBRE NOSOTROS
   ========================================================================== */
function initAboutInteractiveBook(){
  const book=document.getElementById('about-interactive-book');
  if(!book||book.dataset.bookInitialized==='true')return;
  book.dataset.bookInitialized='true';
  const chapters=[...book.querySelectorAll('.about-book__chapter-button')];
  const panels=[...book.querySelectorAll('.about-book__panel')];
  const prev=document.getElementById('about-book-previous');
  const next=document.getElementById('about-book-next');
  const indexBtn=document.getElementById('about-book-index-button');
  const current=document.getElementById('about-book-current');
  const folio=document.getElementById('about-book-folio');
  const sheet=document.getElementById('about-book-turning-sheet');
  const trigger=document.getElementById('about-book-drawer-trigger');
  const drawer=document.getElementById('about-book-drawer');
  const close=document.getElementById('about-book-drawer-close');
  const backdrop=document.getElementById('about-book-drawer-backdrop');
  const order=['history','mission','purpose','values','next'];
  let index=0,animating=false;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const openDrawer=()=>{book.classList.add('drawer-open');drawer?.setAttribute('aria-hidden','false');trigger?.setAttribute('aria-expanded','true');setTimeout(()=>chapters.find(b=>b.classList.contains('is-active'))?.focus(),180)};
  const closeDrawer=()=>{trigger?.focus();book.classList.remove('drawer-open');drawer?.setAttribute('aria-hidden','true');trigger?.setAttribute('aria-expanded','false')};
  function activate(name){panels.forEach(p=>{const active=p.dataset.bookPanel===name;p.classList.toggle('is-active',active);p.hidden=!active;p.setAttribute('aria-hidden',String(!active));if(active)p.scrollTop=0});chapters.forEach(b=>b.classList.toggle('is-active',b.dataset.bookPage===name));index=order.indexOf(name);book.dataset.activePage=name;const n=String(index+1).padStart(2,'0');if(current)current.textContent=n;if(folio)folio.textContent=n;if(prev)prev.disabled=index===0;if(next)next.disabled=index===order.length-1}
  function change(name){const target=order.indexOf(name);if(target<0||target===index||animating){closeDrawer();return}closeDrawer();if(reduced.matches||window.innerWidth<=768){activate(name);return}animating=true;const cls=target>index?'is-turning-forward':'is-turning-backward';book.classList.remove('is-turning-forward','is-turning-backward');if(sheet)void sheet.offsetWidth;book.classList.add(cls);setTimeout(()=>activate(name),285);setTimeout(()=>{book.classList.remove(cls);animating=false},650)}
  trigger?.addEventListener('click',()=>book.classList.contains('drawer-open')?closeDrawer():openDrawer());close?.addEventListener('click',closeDrawer);backdrop?.addEventListener('click',closeDrawer);indexBtn?.addEventListener('click',openDrawer);chapters.forEach(b=>b.addEventListener('click',()=>change(b.dataset.bookPage)));prev?.addEventListener('click',()=>{if(index>0)change(order[index-1])});next?.addEventListener('click',()=>{if(index<order.length-1)change(order[index+1])});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&book.classList.contains('drawer-open')){closeDrawer();trigger?.focus()}});activate(order[0]);
}
