/**
 * LuxeAura Product Detail Page Controller
 * Reads product ID from URL params (?id=...), renders rich details, gallery, options, and related items.
 */

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("product-detail-container");
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || "hb-1";

  // 1. Instant Fast Pre-render if in memory/localStorage (0ms delay)
  const immediate = ProductService.getAllProducts().find(p => p.id === productId || String(p.id) === String(productId));
  if (immediate) {
    document.title = `${immediate.title || immediate.name} | LuxeAura Haute Luxury`;
    renderProductDetails(immediate);
    renderRelatedProducts(immediate.id);
  } else if (container) {
    container.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:48px; align-items:start; padding:40px 0;">
        <div class="skeleton-shimmer" style="width:100%; height:540px; border-radius:var(--radius-lg); background:#EDE6DC;"></div>
        <div>
          <div class="skeleton-shimmer" style="width:30%; height:16px; background:#E8E2D8; border-radius:4px; margin-bottom:14px;"></div>
          <div class="skeleton-shimmer" style="width:85%; height:32px; background:#E0D8CC; border-radius:4px; margin-bottom:18px;"></div>
          <div class="skeleton-shimmer" style="width:25%; height:24px; background:#E8E2D8; border-radius:4px; margin-bottom:24px;"></div>
          <div class="skeleton-shimmer" style="width:100%; height:100px; background:#F2ECE4; border-radius:8px; margin-bottom:30px;"></div>
          <div class="skeleton-shimmer" style="width:100%; height:50px; background:#D4AF37; opacity:0.4; border-radius:8px;"></div>
        </div>
      </div>
    `;
  }

  // 2. Fast Network Refresh
  try {
    const product = await ProductService.getProductById(productId);
    if (!product) {
      if (!immediate && container) {
        container.innerHTML = ProductService.createEmptyStateHtml("The luxury creation you are seeking was not found in our catalog.");
      }
      return;
    }

    document.title = `${product.title || product.name} | LuxeAura Haute Luxury`;
    renderProductDetails(product);
    await renderRelatedProducts(product.id);
  } catch (err) {
    console.warn("Product detail fetch notice:", err);
    if (!immediate && container) {
      container.innerHTML = ProductService.createErrorStateHtml(
        "Unable to retrieve product details from LuxeAura Maison. Please check your connection.",
        "location.reload()"
      );
    }
  }
});

function renderProductDetails(product) {
  const container = document.getElementById("product-detail-container");
  if (!container) return;

  const isWished = Store.isInWishlist(product.id);
  const categoryLabel = product.category === "handbags" ? "Handbags" : "Perfumes";
  const categoryUrl = product.category === "handbags" ? "handbags.html" : "perfumes.html";

  // Gallery Thumbs HTML
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const thumbsHtml = gallery.map((img, idx) => `
    <div class="gallery-thumb ${idx === 0 ? 'active' : ''}" data-src="${img}">
      <img src="${img}" alt="${product.name} View ${idx + 1}">
    </div>
  `).join("");

  // Options / Variants HTML
  let optionsHtml = "";
  let selectedOption = product.options && product.options.length > 0 ? product.options[0] : null;

  if (product.options && product.options.length > 0) {
    if (product.category === "handbags") {
      optionsHtml = `
        <div style="margin-bottom:24px;">
          <div class="variant-group-title">Select Colorway: <span id="selected-color-label" style="font-weight:400; color:var(--text-secondary);">${selectedOption ? selectedOption.name : ''}</span></div>
          <div class="option-pills-list">
            ${product.options.map((opt, idx) => `
              <button class="option-pill-btn ${idx === 0 ? 'active' : ''}" data-option='${JSON.stringify(opt)}'>
                ${opt.colorCode ? `<span style="display:inline-block; width:12px; height:12px; border-radius:50%; background-color:${opt.colorCode}; margin-right:6px; vertical-align:middle; border:1px solid #ccc;"></span>` : ''}
                ${opt.name}
              </button>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      optionsHtml = `
        <div style="margin-bottom:24px;">
          <div class="variant-group-title">Select Flacon Size: <span id="selected-size-label" style="font-weight:400; color:var(--text-secondary);">${selectedOption ? selectedOption.size : ''}</span></div>
          <div class="option-pills-list">
            ${product.options.map((opt, idx) => `
              <button class="option-pill-btn ${idx === 0 ? 'active' : ''}" data-option='${JSON.stringify(opt)}'>
                ${opt.size || opt.name} (${Store.formatPrice(opt.price || product.price)})
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }
  }

  // Specifications / Scent Pyramid Tab HTML
  let specsTabHtml = "";
  if (product.category === "perfumes" && product.fragranceNotes) {
    specsTabHtml = `
      <div style="display:grid; grid-template-columns:1fr; gap:12px;">
        <p><strong>Top Notes:</strong> ${product.fragranceNotes.topNotes}</p>
        <p><strong>Heart Notes:</strong> ${product.fragranceNotes.heartNotes}</p>
        <p><strong>Base Notes:</strong> ${product.fragranceNotes.baseNotes}</p>
        <p><strong>Concentration:</strong> ${product.fragranceNotes.concentration}</p>
        <p><strong>Longevity:</strong> ${product.fragranceNotes.longevity}</p>
      </div>
    `;
  } else if (product.materialDetails) {
    specsTabHtml = `
      <div style="display:grid; grid-template-columns:1fr; gap:12px;">
        <p><strong>Material:</strong> ${product.materialDetails.material}</p>
        <p><strong>Lining:</strong> ${product.materialDetails.lining}</p>
        <p><strong>Hardware:</strong> ${product.materialDetails.hardware}</p>
        <p><strong>Dimensions:</strong> ${product.materialDetails.dimensions}</p>
        <p><strong>Strap Drop:</strong> ${product.materialDetails.strapDrop}</p>
      </div>
    `;
  }

  const installmentAmount = Math.round(product.price / 4);

  container.innerHTML = `
    <!-- Breadcrumbs -->
    <div class="breadcrumbs">
      <a href="index.html">Home</a>
      <span>/</span>
      <a href="${categoryUrl}">${categoryLabel}</a>
      <span>/</span>
      <span>${product.name}</span>
    </div>

    <div class="product-detail-grid">
      <!-- Media Gallery Column -->
      <div class="detail-gallery">
        <div class="main-image-box">
          <img src="${gallery[0]}" alt="${product.name}" id="main-product-img">
        </div>
        <div class="gallery-thumbs">
          ${thumbsHtml}
        </div>
      </div>

      <!-- Product Information Column -->
      <div class="detail-info">
        <span class="detail-badge">${product.badge || 'Haute Creation'}</span>
        <h1 class="detail-title">${product.name}</h1>
        <p class="detail-subtitle">${product.subtitle}</p>

        <!-- Rating -->
        <div class="product-rating" style="margin-bottom:20px; font-size:0.95rem;">
          <i class="fa-solid fa-star"></i>
          <span class="score">${product.rating}</span>
          <span style="color:var(--text-muted); margin-left:8px;">• ${product.reviewsCount} verified connoisseur reviews</span>
        </div>

        <!-- Price -->
        <div class="detail-price-box">
          <span class="detail-current-price" id="detail-price-display">${Store.formatPrice(selectedOption && selectedOption.price ? selectedOption.price : product.price)}</span>
          ${product.originalPrice ? `<span class="detail-original-price">${Store.formatPrice(product.originalPrice)}</span>` : ''}
        </div>

        <!-- Installment Callout -->
        <div class="installment-callout">
          <i class="fa-solid fa-credit-card" style="color:var(--gold-dark);"></i>
          <span>Or 4 interest-free payments of <strong>$${installmentAmount}</strong> with Luxe Pay.</span>
        </div>

        <!-- Variant Selector -->
        ${optionsHtml}

        <!-- Quantity Selector & Actions -->
        <div class="detail-qty-row">
          <div class="qty-counter">
            <button class="qty-btn" id="detail-qty-minus" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
            <input type="text" class="qty-input" id="detail-qty-val" value="1" readonly>
            <button class="qty-btn" id="detail-qty-plus" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
          </div>

          <button class="btn btn-icon btn-outline ${isWished ? 'active' : ''}" id="detail-wishlist-btn" aria-label="Wishlist">
            <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart" style="${isWished ? 'color:#C0392B;' : ''}"></i>
          </button>
        </div>

        <!-- CTA Buttons -->
        <div class="detail-cta-row">
          <button class="btn btn-primary" id="detail-add-bag-btn">
            <i class="fa-solid fa-bag-shopping"></i> Add to Bag
          </button>
          <button class="btn btn-dark" id="detail-buy-now-btn">
            Buy Now
          </button>
        </div>

        <!-- Trust Badges -->
        <div class="detail-trust-badges" style="display:flex; flex-wrap:wrap; gap:14px; padding:18px 0; border-top:1px solid var(--border-subtle); border-bottom:1px solid var(--border-subtle); margin-bottom:24px; font-size:0.8rem; color:var(--text-secondary);">
          <div><i class="fa-solid fa-shield-halved" style="color:var(--gold-dark); margin-right:6px;"></i> 100% Authentic Guarantee</div>
          <div><i class="fa-solid fa-box-open" style="color:var(--gold-dark); margin-right:6px;"></i> Signature Gift Box</div>
          <div><i class="fa-solid fa-rotate-left" style="color:var(--gold-dark); margin-right:6px;"></i> 30-Day Returns</div>
        </div>

        <!-- Accordions -->
        <div class="accordion-group">
          <!-- Accordion 1: Description -->
          <div class="accordion-item active">
            <button class="accordion-header">
              <span>Maison Description</span>
              <i class="fa-solid fa-chevron-down accordion-icon"></i>
            </button>
            <div class="accordion-body">
              <p>${product.description}</p>
            </div>
          </div>

          <!-- Accordion 2: Specifications / Notes -->
          <div class="accordion-item">
            <button class="accordion-header">
              <span>${product.category === 'handbags' ? 'Materials & Dimensions' : 'Olfactory Pyramid & Sillage'}</span>
              <i class="fa-solid fa-chevron-down accordion-icon"></i>
            </button>
            <div class="accordion-body">
              ${specsTabHtml}
            </div>
          </div>

          <!-- Accordion 3: Artisan Craft & Care -->
          <div class="accordion-item">
            <button class="accordion-header">
              <span>Artisan Craft & Preservation</span>
              <i class="fa-solid fa-chevron-down accordion-icon"></i>
            </button>
            <div class="accordion-body">
              <p>Each LuxeAura creation is produced in limited artisanal runs. Protect leather accessories from prolonged direct sunlight and humidity. Store your flacons in a cool, shaded environment to preserve the volatile top note oils.</p>
            </div>
          </div>

          <!-- Accordion 4: Complimentary Delivery -->
          <div class="accordion-item">
            <button class="accordion-header">
              <span>Complimentary Shipping & Returns</span>
              <i class="fa-solid fa-chevron-down accordion-icon"></i>
            </button>
            <div class="accordion-body">
              <p>Every acquisition is packaged in our embossed midnight obsidian gift box with silk champagne ribbon. Complimentary express courier delivery on all orders exceeding $250. Hassle-free 30-day returns.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Gallery Thumbnail Click Handling
  const mainImg = document.getElementById("main-product-img");
  container.querySelectorAll(".gallery-thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      container.querySelectorAll(".gallery-thumb").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      mainImg.src = thumb.dataset.src;
    });
  });

  // Variant Pill Selection
  let currentSelectedOption = selectedOption;
  container.querySelectorAll(".option-pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".option-pill-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentSelectedOption = JSON.parse(btn.dataset.option);

      const colorLabel = document.getElementById("selected-color-label");
      if (colorLabel && currentSelectedOption.name) colorLabel.textContent = currentSelectedOption.name;

      const sizeLabel = document.getElementById("selected-size-label");
      if (sizeLabel && currentSelectedOption.size) sizeLabel.textContent = currentSelectedOption.size;

      const priceDisplay = document.getElementById("detail-price-display");
      if (priceDisplay && currentSelectedOption.price) {
        priceDisplay.textContent = Store.formatPrice(currentSelectedOption.price);
      }
    });
  });

  // Quantity Counter
  let quantity = 1;
  const qtyValEl = document.getElementById("detail-qty-val");
  document.getElementById("detail-qty-minus")?.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      qtyValEl.value = quantity;
    }
  });
  document.getElementById("detail-qty-plus")?.addEventListener("click", () => {
    if (quantity < 10) {
      quantity++;
      qtyValEl.value = quantity;
    }
  });

  // Wishlist Action
  const wishlistBtn = document.getElementById("detail-wishlist-btn");
  wishlistBtn?.addEventListener("click", () => {
    const isAdded = Store.toggleWishlist(product.id);
    wishlistBtn.classList.toggle("active", isAdded);
    const icon = wishlistBtn.querySelector("i");
    if (icon) {
      icon.className = isAdded ? "fa-solid fa-heart" : "fa-regular fa-heart";
      icon.style.color = isAdded ? "#C0392B" : "";
    }
  });

  // Add to Bag Action
  document.getElementById("detail-add-bag-btn")?.addEventListener("click", () => {
    Store.addToCart(product.id, quantity, currentSelectedOption);
    window.openCartDrawer();
  });

  // Buy Now Action
  document.getElementById("detail-buy-now-btn")?.addEventListener("click", () => {
    Store.addToCart(product.id, quantity, currentSelectedOption);
    window.openCartDrawer();
    Store.showToast("Proceeding directly to secure checkout...", "info");
  });

  // Accordion Expand/Collapse
  container.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      item.classList.toggle("active");
    });
  });
}

async function renderRelatedProducts(currentId) {
  const container = document.getElementById("related-products-grid");
  if (!container) return;

  try {
    const related = await ProductService.getRelatedProducts(currentId, 4);
    if (related.length > 0) {
      container.innerHTML = related.map(p => createProductCardHtml(p)).join("");
      attachProductCardEvents(container);
    }
  } catch (e) {
    console.warn("Could not load related products:", e);
  }
}
