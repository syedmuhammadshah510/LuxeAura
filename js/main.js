/**
 * LuxeAura - Main Site Controller
 * Handles Navigation, Drawers, Modals, Search, Countdown, and Page Interactions
 */

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initMobileDrawer();
  initCartDrawer();
  initWishlistDrawer();
  initSearchModal();
  initQuickViewModal();
  initCountdownTimer();
  initNewsletter();
  initPageSpecifics();
});

/* ==========================================================================
   Header & Sticky Navigation
   ========================================================================== */
function initHeader() {
  const header = document.querySelector(".header");
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================================
   Mobile Navigation Drawer
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.querySelector(".mobile-toggle");
  const drawer = document.querySelector(".mobile-drawer");
  const closeBtn = document.querySelector(".mobile-drawer-close");
  const backdrop = document.querySelector(".drawer-backdrop");

  if (!toggleBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add("active");
    if (backdrop) backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    drawer.classList.remove("active");
    if (backdrop) backdrop.classList.remove("active");
    document.body.style.overflow = "";
  };

  toggleBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
}

/* ==========================================================================
   Side Cart Drawer
   ========================================================================== */
function initCartDrawer() {
  const cartTriggerBtns = document.querySelectorAll(".cart-trigger");
  const cartDrawer = document.querySelector(".cart-drawer");
  const closeBtn = document.querySelector(".cart-drawer-close");
  const backdrop = document.querySelector(".drawer-backdrop");

  if (!cartDrawer) return;

  const openCart = () => {
    renderCartItems();
    cartDrawer.classList.add("active");
    if (backdrop) backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeCart = () => {
    cartDrawer.classList.remove("active");
    if (backdrop) backdrop.classList.remove("active");
    document.body.style.overflow = "";
  };

  cartTriggerBtns.forEach(btn => btn.addEventListener("click", (e) => {
    e.preventDefault();
    openCart();
  }));

  if (closeBtn) closeBtn.addEventListener("click", closeCart);

  // Re-render whenever cart changes
  window.addEventListener("luxeaura:cart-updated", () => {
    renderCartItems();
  });

  // Attach global openCart helper
  window.openCartDrawer = openCart;
}

function renderCartItems() {
  const container = document.querySelector(".cart-drawer-items");
  const subtotalEl = document.querySelector(".cart-subtotal-val");
  const progressBar = document.querySelector(".shipping-progress-bar");
  const progressText = document.querySelector(".shipping-goal-text");

  if (!container) return;

  const items = Store.cart;
  const total = Store.getCartTotal();
  const freeShippingThreshold = 250;

  // Update Free Shipping Bar
  if (progressBar && progressText) {
    if (total >= freeShippingThreshold) {
      progressBar.style.width = "100%";
      progressText.innerHTML = `<span>Complimentary Express Shipping Unlocked!</span><span><i class="fa-solid fa-check-circle" style="color:#27AE60"></i></span>`;
    } else {
      const remaining = freeShippingThreshold - total;
      const percentage = Math.min(100, Math.round((total / freeShippingThreshold) * 100));
      progressBar.style.width = `${percentage}%`;
      progressText.innerHTML = `<span>Add <strong>${Store.formatPrice(remaining)}</strong> for Free Express Delivery</span><span>${percentage}%</span>`;
    }
  }

  // Update Subtotal
  if (subtotalEl) {
    subtotalEl.textContent = Store.formatPrice(total);
  }

  if (items.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-state">
        <div class="cart-empty-icon"><i class="fa-solid fa-bag-shopping"></i></div>
        <h4 class="cart-empty-title">Your Bag is Empty</h4>
        <p class="cart-empty-desc">Discover our curated haute collection of handbags and signature fragrances.</p>
        <a href="shop.html" class="btn btn-primary btn-sm">Explore Collection</a>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="cart-item" data-id="${item.id}" data-option="${item.selectedOption || ''}">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <a href="product-detail.html?id=${item.id}" class="cart-item-name">${item.name}</a>
        ${item.selectedOption ? `<span class="cart-item-option">${item.selectedOption}</span>` : ''}
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:2px;">
          <span class="cart-item-price">${Store.formatPrice(item.price)}</span>
          <span style="font-size:0.8rem; font-weight:700; color:var(--text-primary);">Subtotal: ${Store.formatPrice(item.price * item.quantity)}</span>
        </div>
        <div class="cart-item-qty">
          <button class="cart-qty-btn qty-dec" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
          <span class="cart-qty-val">${item.quantity}</span>
          <button class="cart-qty-btn qty-inc" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-remove" aria-label="Remove item"><i class="fa-regular fa-trash-can"></i></button>
    </div>
  `).join("");

  // Attach Item Event Listeners
  container.querySelectorAll(".cart-item").forEach(el => {
    const id = el.dataset.id;
    const option = el.dataset.option;

    el.querySelector(".qty-dec")?.addEventListener("click", () => {
      Store.updateQuantity(id, option, -1);
    });

    el.querySelector(".qty-inc")?.addEventListener("click", () => {
      Store.updateQuantity(id, option, 1);
    });

    el.querySelector(".cart-item-remove")?.addEventListener("click", () => {
      Store.removeFromCart(id, option);
    });
  });
}

// Global Checkout Navigation Helper
window.goToCheckout = () => {
  if (!Store.cart || Store.cart.length === 0) {
    Store.showToast("Your shopping bag is empty. Please select an item first.", "warning");
    return;
  }
  window.location.href = "checkout.html";
};

/* ==========================================================================
   Wishlist Drawer
   ========================================================================== */
function initWishlistDrawer() {
  const wishlistTriggers = document.querySelectorAll(".wishlist-trigger");
  const wishlistDrawer = document.querySelector(".wishlist-drawer");
  const closeBtn = document.querySelector(".wishlist-drawer-close");
  const backdrop = document.querySelector(".drawer-backdrop");

  if (!wishlistDrawer) return;

  const openWishlist = () => {
    renderWishlistItems();
    wishlistDrawer.classList.add("active");
    if (backdrop) backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeWishlist = () => {
    wishlistDrawer.classList.remove("active");
    if (backdrop) backdrop.classList.remove("active");
    document.body.style.overflow = "";
  };

  wishlistTriggers.forEach(btn => btn.addEventListener("click", (e) => {
    e.preventDefault();
    openWishlist();
  }));

  if (closeBtn) closeBtn.addEventListener("click", closeWishlist);

  window.addEventListener("luxeaura:wishlist-updated", () => {
    renderWishlistItems();
  });
}

function renderWishlistItems() {
  const container = document.querySelector(".wishlist-drawer-items");
  if (!container) return;

  const ids = Store.wishlist;
  const products = ids.map(id => ProductService.getProductById(id)).filter(Boolean);

  if (products.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-state">
        <div class="cart-empty-icon"><i class="fa-regular fa-heart"></i></div>
        <h4 class="cart-empty-title">Your Wishlist is Empty</h4>
        <p class="cart-empty-desc">Save your favourite handbags and luxury perfumes to review later.</p>
        <a href="shop.html" class="btn btn-primary btn-sm">Explore Collection</a>
      </div>
    `;
    return;
  }

  container.innerHTML = products.map(p => `
    <div class="cart-item" data-id="${p.id}">
      <img src="${p.image}" alt="${p.name}" class="cart-item-img">
      <div class="cart-item-info">
        <a href="product-detail.html?id=${p.id}" class="cart-item-name">${p.name}</a>
        <span class="cart-item-price">${Store.formatPrice(p.price)}</span>
        <button class="btn btn-sm btn-primary" style="margin-top:8px;" onclick="Store.addToCart('${p.id}'); Store.toggleWishlist('${p.id}');">
          Move to Bag
        </button>
      </div>
      <button class="cart-item-remove" onclick="Store.toggleWishlist('${p.id}')" aria-label="Remove item">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
  `).join("");
}

/* ==========================================================================
   Search Modal & Instant Results
   ========================================================================== */
function initSearchModal() {
  const searchTriggers = document.querySelectorAll(".search-trigger");
  const modal = document.querySelector(".search-modal");
  const closeBtn = document.querySelector(".search-modal-close");
  const input = document.querySelector(".search-input-field");
  const resultsContainer = document.querySelector(".search-results-grid");
  const backdrop = document.querySelector(".drawer-backdrop");

  if (!modal || !input) return;

  const openSearch = () => {
    modal.classList.add("active");
    if (backdrop) backdrop.classList.add("active");
    input.focus();
    document.body.style.overflow = "hidden";
  };

  const closeSearch = () => {
    modal.classList.remove("active");
    if (backdrop) backdrop.classList.remove("active");
    document.body.style.overflow = "";
    input.value = "";
    if (resultsContainer) resultsContainer.innerHTML = "";
  };

  searchTriggers.forEach(btn => btn.addEventListener("click", (e) => {
    e.preventDefault();
    openSearch();
  }));

  if (closeBtn) closeBtn.addEventListener("click", closeSearch);

  input.addEventListener("input", (e) => {
    const query = e.target.value.trim();
    if (!resultsContainer) return;

    if (query.length < 2) {
      resultsContainer.innerHTML = "";
      return;
    }

    const matches = ProductService.searchProducts(query);
    if (matches.length === 0) {
      resultsContainer.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#8C8680; padding:20px 0;">No luxury items found matching "${query}".</p>`;
      return;
    }

    resultsContainer.innerHTML = matches.slice(0, 4).map(p => createProductCardHtml(p)).join("");
    attachProductCardEvents(resultsContainer);
  });
}

/* ==========================================================================
   Quick View Modal
   ========================================================================== */
function initQuickViewModal() {
  const modal = document.querySelector(".quick-view-modal");
  const closeBtn = document.querySelector(".quick-view-close");
  const backdrop = document.querySelector(".drawer-backdrop");

  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove("active");
    if (backdrop) backdrop.classList.remove("active");
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  window.openQuickView = (productId) => {
    const product = ProductService.getProductById(productId);
    if (!product) return;

    const modalContent = modal.querySelector(".quick-view-body");
    if (!modalContent) return;

    let optionsHtml = "";
    if (product.options && product.options.length > 0) {
      optionsHtml = `
        <div class="variant-group">
          <div class="variant-group-title">Select ${product.category === "handbags" ? "Color" : "Size"}</div>
          <div class="option-pills-list">
            ${product.options.map((opt, idx) => `
              <button class="option-pill-btn ${idx === 0 ? 'active' : ''}" data-option='${JSON.stringify(opt)}'>
                ${opt.name || opt.size}
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }

    modalContent.innerHTML = `
      <div class="quick-view-grid">
        <div class="quick-view-media">
          <img src="${product.image}" alt="${product.name}" id="quick-view-main-img">
        </div>
        <div class="quick-view-info">
          <span class="product-cat">${product.category === 'handbags' ? 'Haute Leather' : 'Niche Fragrance'}</span>
          <h3 class="quick-view-title">${product.name}</h3>
          <div class="product-rating" style="margin-bottom:12px;">
            <i class="fa-solid fa-star"></i>
            <span class="score">${product.rating}</span>
            <span style="color:#8C8680; margin-left:6px;">(${product.reviewsCount} verified reviews)</span>
          </div>
          <div class="detail-price-box" style="margin-bottom:16px;">
            <span class="detail-current-price">${Store.formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="detail-original-price">${Store.formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <p class="quick-view-desc">${product.description}</p>
          ${optionsHtml}
          <div class="quick-view-actions">
            <button class="btn btn-primary" id="quick-view-add-btn">Add to Bag</button>
            <a href="product-detail.html?id=${product.id}" class="btn btn-outline">Full Details</a>
          </div>
        </div>
      </div>
    `;

    // Handle option selection
    let selectedOption = product.options && product.options.length > 0 ? product.options[0] : null;
    modalContent.querySelectorAll(".option-pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        modalContent.querySelectorAll(".option-pill-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedOption = JSON.parse(btn.dataset.option);
      });
    });

    // Add to Bag action
    modalContent.querySelector("#quick-view-add-btn")?.addEventListener("click", () => {
      Store.addToCart(product.id, 1, selectedOption);
      closeModal();
      window.openCartDrawer();
    });

    modal.classList.add("active");
    if (backdrop) backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  };
}

/* ==========================================================================
   Promotional Banner Countdown Timer
   ========================================================================== */
function initCountdownTimer() {
  const daysEl = document.getElementById("countdown-days");
  const hoursEl = document.getElementById("countdown-hours");
  const minsEl = document.getElementById("countdown-mins");
  const secsEl = document.getElementById("countdown-secs");

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // Set target date 5 days from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 5);

  const update = () => {
    const now = new Date().getTime();
    const diff = targetDate.getTime() - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = String(d).padStart(2, "0");
    hoursEl.textContent = String(h).padStart(2, "0");
    minsEl.textContent = String(m).padStart(2, "0");
    secsEl.textContent = String(s).padStart(2, "0");
  };

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   Newsletter Subscription
   ========================================================================== */
function initNewsletter() {
  const forms = document.querySelectorAll(".newsletter-form");
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      if (input && input.value) {
        Store.showToast("Welcome to LuxeAura VIP. Your 15% discount code is: LUXE15", "success");
        input.value = "";
      }
    });
  });
}

/* ==========================================================================
   Product Card HTML Generator & Event Binder
   ========================================================================== */
function createProductCardHtml(product) {
  const isWished = Store.isInWishlist(product.id);
  const badgeClass = product.badge ? `badge-${product.badge.toLowerCase().replace(/\s+/g, '-')}` : '';

  let scentNotesHtml = "";
  if (product.category === "perfumes" && product.scentFamily) {
    scentNotesHtml = `
      <div class="scent-pills">
        <span class="scent-pill">${product.scentFamily}</span>
      </div>
    `;
  }

  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-media">
        <a href="product-detail.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
        </a>
        ${product.badge ? `<span class="product-badge ${badgeClass}">${product.badge}</span>` : ''}
        <button class="btn-wishlist ${isWished ? 'active' : ''}" aria-label="Toggle Wishlist" data-id="${product.id}">
          <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>
        <button class="btn-quick-view" data-id="${product.id}">Quick View</button>
      </div>
      <div class="product-info">
        <div class="product-meta">
          <span class="product-cat">${product.category === 'handbags' ? 'Handbag' : 'Perfume'}</span>
          <div class="product-rating">
            <i class="fa-solid fa-star"></i>
            <span class="score">${product.rating}</span>
          </div>
        </div>
        <h3 class="product-name">
          <a href="product-detail.html?id=${product.id}">${product.name}</a>
        </h3>
        <p class="product-subtitle-text">${product.subtitle}</p>
        ${scentNotesHtml}
        <div class="product-pricing">
          <span class="current-price">${Store.formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="original-price">${Store.formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <button class="btn-card-add" data-id="${product.id}">
          <i class="fa-solid fa-bag-shopping"></i> Add to Bag
        </button>
      </div>
    </div>
  `;
}

function attachProductCardEvents(container = document) {
  // Wishlist toggle
  container.querySelectorAll(".btn-wishlist").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.dataset.id;
      const isAdded = Store.toggleWishlist(id);
      btn.classList.toggle("active", isAdded);
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = isAdded ? "fa-solid fa-heart" : "fa-regular fa-heart";
      }
    });
  });

  // Quick View
  container.querySelectorAll(".btn-quick-view").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.dataset.id;
      window.openQuickView(id);
    });
  });

  // Direct Add to Bag
  container.querySelectorAll(".btn-card-add").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.dataset.id;
      Store.addToCart(id, 1);
      window.openCartDrawer();
    });
  });
}

/* ==========================================================================
   Page Specific Renderers (Homepage, Tabs, etc.)
   ========================================================================== */
async function initPageSpecifics() {
  const featuredHandbagsContainer = document.getElementById("featured-handbags-grid");
  const featuredPerfumesContainer = document.getElementById("featured-perfumes-grid");
  const tabCollectionContainer = document.getElementById("tab-products-grid");
  const tabBtns = document.querySelectorAll(".tabs-nav .tab-btn");

  function renderAll(products) {
    if (!products || products.length === 0) return;

    // Homepage Featured Handbags
    if (featuredHandbagsContainer) {
      const handbags = products.filter(p => p.category === "handbags" && (p.isFeatured || p.isBestSeller || true)).slice(0, 4);
      if (handbags.length > 0) {
        featuredHandbagsContainer.innerHTML = handbags.map(p => createProductCardHtml(p)).join("");
        attachProductCardEvents(featuredHandbagsContainer);
      }
    }

    // Homepage Featured Perfumes
    if (featuredPerfumesContainer) {
      const perfumes = products.filter(p => p.category === "perfumes" && (p.isFeatured || p.isBestSeller || true)).slice(0, 4);
      if (perfumes.length > 0) {
        featuredPerfumesContainer.innerHTML = perfumes.map(p => createProductCardHtml(p)).join("");
        attachProductCardEvents(featuredPerfumesContainer);
      }
    }

    // Homepage Tabbed Collection
    if (tabCollectionContainer && tabBtns.length > 0) {
      const activeTabBtn = document.querySelector(".tabs-nav .tab-btn.active") || tabBtns[0];
      const activeTab = activeTabBtn ? activeTabBtn.dataset.tab : "new";
      
      const renderTab = (type) => {
        let items = [];
        if (type === "new") {
          items = products.filter(p => p.isNewArrival || true).slice(0, 8);
        } else {
          items = products.filter(p => p.isBestSeller || true).slice(0, 8);
        }
        tabCollectionContainer.innerHTML = items.map(p => createProductCardHtml(p)).join("");
        attachProductCardEvents(tabCollectionContainer);
      };

      tabBtns.forEach(btn => {
        btn.onclick = () => {
          tabBtns.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderTab(btn.dataset.tab);
        };
      });

      renderTab(activeTab);
    }
  }

  // 1. Instant Synchronous Pre-render (0ms delay!)
  const immediateProducts = ProductService.getAllProducts();
  if (immediateProducts && immediateProducts.length > 0) {
    renderAll(immediateProducts);
  } else {
    if (featuredHandbagsContainer) featuredHandbagsContainer.innerHTML = ProductService.createSkeletonCardsHtml(4);
    if (featuredPerfumesContainer) featuredPerfumesContainer.innerHTML = ProductService.createSkeletonCardsHtml(4);
    if (tabCollectionContainer) tabCollectionContainer.innerHTML = ProductService.createSkeletonCardsHtml(4);
  }

  // 2. Asynchronous Firestore Refresh
  try {
    const freshProducts = await ProductService.getProducts();
    renderAll(freshProducts);
  } catch (err) {
    console.warn("Homepage products fetch notice:", err);
    if (!immediateProducts || immediateProducts.length === 0) {
      const errorHtml = ProductService.createErrorStateHtml("Could not load creations from LuxeAura Maison. Please check your internet connection.");
      if (featuredHandbagsContainer) featuredHandbagsContainer.innerHTML = errorHtml;
      if (featuredPerfumesContainer) featuredPerfumesContainer.innerHTML = errorHtml;
      if (tabCollectionContainer) tabCollectionContainer.innerHTML = errorHtml;
    }
  }
}

// Global Exports
window.createProductCardHtml = createProductCardHtml;
window.attachProductCardEvents = attachProductCardEvents;
