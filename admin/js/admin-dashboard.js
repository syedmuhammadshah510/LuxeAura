/**
 * LuxeAura Admin Portal - Data Controller, CRUD Engine & Metric Aggregator
 * Pulls, creates, updates, and deletes live data in Cloud Firestore collections:
 * 'products', 'orders', 'users'
 */

const AdminDashboard = {
  products: [],
  orders: [],
  users: [],

  formatPrice(num) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2
    }).format(num || 0);
  },

  formatDate(dateVal) {
    if (!dateVal) return "Recent";
    if (typeof dateVal === "object" && dateVal.seconds) {
      return new Date(dateVal.seconds * 1000).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
    }
    const d = new Date(dateVal);
    return isNaN(d.getTime()) ? "Recent" : d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  },

  /**
   * Toast notification display
   */
  showToast(message, type = "success") {
    let container = document.getElementById("admin-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "admin-toast-container";
      container.className = "admin-toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `admin-toast toast-${type}`;
    
    let iconClass = "fa-solid fa-circle-check";
    if (type === "error") iconClass = "fa-solid fa-circle-exclamation";
    if (type === "info") iconClass = "fa-solid fa-circle-info";

    toast.innerHTML = `
      <i class="${iconClass}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.classList.add("show"), 10);

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 350);
    }, 4000);
  },

  /**
   * Invalidate product cache across the entire application
   */
  invalidateProductCache() {
    try {
      localStorage.removeItem("luxeaura_products_cache");
      if (typeof ProductService !== "undefined") {
        ProductService.cachedProducts = null;
      }
    } catch (e) {
      console.warn("Cache invalidation note:", e);
    }
  },

  /**
   * Helper: Race a Promise against a fast timeout (1500ms)
   */
  withTimeout(promise, ms = 1500) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("Timeout")), ms);
      promise
        .then(res => { clearTimeout(timer); resolve(res); })
        .catch(err => { clearTimeout(timer); reject(err); });
    });
  },

  /**
   * Fetches all products directly from Firestore (pure real data)
   */
  async fetchProducts(forceFresh = false) {
    if (!forceFresh && this.products && this.products.length > 0) {
      return this.products;
    }

    if (typeof firebase !== "undefined" && firebase.firestore) {
      try {
        const db = firebase.firestore();
        const snap = await this.withTimeout(db.collection("products").get(), 1800);
        if (snap && !snap.empty) {
          const list = [];
          snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
          this.products = list;
          return list;
        } else {
          this.products = [];
          return [];
        }
      } catch (e) {
        console.warn("Firestore products fetch notice:", e);
      }
    }

    this.products = [];
    return [];
  },

  /**
   * Fetches all orders from Firestore or local history (pure real data)
   */
  async fetchOrders() {
    let orderList = [];

    if (typeof firebase !== "undefined" && firebase.firestore) {
      try {
        const db = firebase.firestore();
        const snap = await this.withTimeout(db.collection("orders").get(), 1800);
        if (snap && !snap.empty) {
          snap.forEach(doc => {
            const d = doc.data();
            orderList.push({
              id: doc.id,
              orderNumber: d.orderNumber || doc.id,
              customer: d.customer || { name: "VIP Patron", email: "client@luxeaura.com" },
              items: d.items || [],
              total: Number(d.total) || 0,
              status: d.status || "Pending",
              createdAt: d.createdAt || new Date().toISOString()
            });
          });
        }
      } catch (e) {
        console.warn("Firestore orders fetch fallback:", e);
      }
    }

    // Merge with any real session orders placed by user in this browser
    try {
      const localHistory = JSON.parse(localStorage.getItem("luxeaura_orders_history") || "[]");
      localHistory.forEach(localOrder => {
        if (!orderList.some(o => o.id === localOrder.id || o.orderNumber === localOrder.orderNumber)) {
          orderList.unshift(localOrder);
        }
      });
    } catch (e) {}

    this.orders = orderList;
    return orderList;
  },

  /**
   * Fetches customer accounts count from Firestore 'users' collection
   */
  async fetchCustomers() {
    let usersList = [];

    if (typeof firebase !== "undefined" && firebase.firestore) {
      try {
        const db = firebase.firestore();
        const snap = await this.withTimeout(db.collection("users").get(), 1800);
        if (snap && !snap.empty) {
          snap.forEach(doc => usersList.push({ id: doc.id, ...doc.data() }));
        }
      } catch (e) {
        console.warn("Firestore users fetch notice:", e);
      }
    }

    this.users = usersList;
    return usersList;
  },

  /**
   * Clears any local demo session orders and refreshes dashboard
   */
  clearLocalOrders() {
    localStorage.removeItem("luxeaura_orders_history");
    this.orders = [];
    this.showToast("Local order cache cleared.", "info");
    this.initOverview();
  },

  /**
   * 1. Overview Page Controller
   */
  async initOverview() {
    const productsEl = document.getElementById("stat-total-products");
    const ordersEl = document.getElementById("stat-total-orders");
    const customersEl = document.getElementById("stat-total-customers");
    const salesEl = document.getElementById("stat-total-sales");
    const recentTbody = document.getElementById("admin-recent-orders-tbody");

    const [products, orders, users] = await Promise.all([
      this.fetchProducts(true),
      this.fetchOrders(),
      this.fetchCustomers()
    ]);

    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalCustomers = users.length;
    const totalSales = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

    if (productsEl) productsEl.textContent = totalProducts;
    if (ordersEl) ordersEl.textContent = totalOrders;
    if (customersEl) customersEl.textContent = totalCustomers;
    if (salesEl) salesEl.textContent = this.formatPrice(totalSales);

    if (recentTbody) {
      if (orders.length === 0) {
        recentTbody.innerHTML = `
          <tr>
            <td colspan="6" style="text-align:center; padding:50px 20px; color:var(--admin-text-subtle);">
              <div style="font-size:2rem; color:var(--admin-accent); margin-bottom:12px;"><i class="fa-solid fa-box-open"></i></div>
              <div style="font-size:1rem; font-weight:600; color:#FFFFFF; margin-bottom:4px;">No Client Acquisitions Yet</div>
              <div style="font-size:0.82rem; color:var(--admin-text-subtle); max-width:400px; margin:0 auto;">
                Client orders placed through the customer storefront will automatically appear here in real-time.
              </div>
            </td>
          </tr>
        `;
      } else {
        recentTbody.innerHTML = orders.slice(0, 6).map(order => {
          const custName = (order.customer && (order.customer.name || order.customer.fullName)) || "VIP Client";
          const custEmail = (order.customer && order.customer.email) || "client@luxeaura.com";
          const itemCount = order.items ? order.items.reduce((s, i) => s + (Number(i.quantity) || 1), 0) : 1;
          const status = order.status || "Pending";
          const statusClass = `status-${status.toLowerCase()}`;

          return `
            <tr>
              <td><span style="font-family:var(--font-mono); font-weight:700; color:var(--admin-accent);">#${order.orderNumber || order.id}</span></td>
              <td>
                <div style="font-weight:600; color:#FFF;">${custName}</div>
                <div style="font-size:0.75rem; color:var(--admin-text-subtle);">${custEmail}</div>
              </td>
              <td>${itemCount} ${itemCount === 1 ? 'item' : 'items'}</td>
              <td style="font-weight:700; color:#FFF;">${this.formatPrice(order.total)}</td>
              <td>
                <span class="status-pill ${statusClass}">
                  <span class="status-dot"></span>
                  ${status}
                </span>
              </td>
              <td style="color:var(--admin-text-muted); font-size:0.8rem;">${this.formatDate(order.createdAt)}</td>
            </tr>
          `;
        }).join("");
      }
    }
  },

  /**
   * 2. Products Page Controller & CRUD Handler
   */
  async initProductsPage() {
    const tableBody = document.getElementById("admin-products-table-tbody");
    const searchInput = document.getElementById("admin-product-search");
    const catSelect = document.getElementById("admin-product-cat-filter");
    const countBadge = document.getElementById("admin-products-total-count");

    // Modal elements
    const modalBackdrop = document.getElementById("product-modal-backdrop");
    const modalForm = document.getElementById("product-modal-form");
    const modalTitle = document.getElementById("product-modal-title");
    const openAddBtn = document.getElementById("open-add-product-btn");
    const closeBtn = document.getElementById("close-product-modal-btn");
    const cancelBtn = document.getElementById("cancel-product-modal-btn");
    const imageInput = document.getElementById("prod-image");
    const imagePreview = document.getElementById("prod-image-preview");

    let currentQuery = "";
    let currentCategory = "all";

    const loadAndRender = async () => {
      const products = await this.fetchProducts(true);
      render(products);
    };

    const render = (products) => {
      if (!tableBody) return;
      let filtered = [...products];

      if (currentCategory !== "all") {
        filtered = filtered.filter(p => (p.category || "").toLowerCase() === currentCategory.toLowerCase());
      }

      if (currentQuery.trim()) {
        const q = currentQuery.toLowerCase().trim();
        filtered = filtered.filter(p => 
          (p.title && p.title.toLowerCase().includes(q)) ||
          (p.name && p.name.toLowerCase().includes(q)) ||
          (p.subcategory && p.subcategory.toLowerCase().includes(q)) ||
          (p.id && String(p.id).toLowerCase().includes(q))
        );
      }

      if (countBadge) countBadge.textContent = `${filtered.length} creations`;

      if (filtered.length === 0) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="7" style="text-align:center; padding:60px 20px; color:var(--admin-text-subtle);">
              <div style="font-size:2.5rem; color:var(--admin-accent); margin-bottom:12px;"><i class="fa-solid fa-gem"></i></div>
              <div style="font-size:1.1rem; font-weight:600; color:#FFFFFF; margin-bottom:6px;">No Creations in Catalog</div>
              <div style="font-size:0.85rem; color:var(--admin-text-subtle); max-width:420px; margin:0 auto 20px auto;">
                Your inventory is currently empty. Click below to add your first handcrafted luxury piece to the Maison catalog.
              </div>
              <button class="btn-action btn-action-primary" onclick="AdminDashboard.openProductModal(null)" style="padding:10px 20px; font-size:0.88rem;">
                <i class="fa-solid fa-plus"></i> Add Your First Creation
              </button>
            </td>
          </tr>
        `;
        return;
      }

      tableBody.innerHTML = filtered.map(p => {
        const title = p.title || p.name || "Haute Creation";
        const catFormatted = (p.category || "handbags").charAt(0).toUpperCase() + (p.category || "handbags").slice(1);
        const sub = p.subcategory || (p.category === "perfumes" ? "Extrait de Parfum" : "Haute Leather");
        const price = Number(p.price) || 0;
        const rating = Number(p.rating) || 5.0;

        return `
          <tr data-id="${p.id}">
            <td>
              <div class="product-row-info">
                <img src="../${p.image}" alt="${title}" class="product-thumb" onerror="this.src='../Images/Handbags/istockphoto-1271796113-1024x1024.jpg'">
                <div>
                  <span class="product-name-bold">${title}</span>
                  <span class="product-sub-cat">${sub}</span>
                </div>
              </div>
            </td>
            <td><span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--admin-text-muted);">${p.id}</span></td>
            <td>
              <span class="status-pill status-processing">${catFormatted}</span>
            </td>
            <td style="font-weight:700; color:#FFF;">${this.formatPrice(price)}</td>
            <td>
              <span class="status-pill status-active">
                <span class="status-dot"></span> In Stock
              </span>
            </td>
            <td>
              <span style="color:#F59E0B; font-size:0.85rem;"><i class="fa-solid fa-star"></i> ${rating.toFixed(1)}</span>
            </td>
            <td style="text-align:right;">
              <div style="display:inline-flex; align-items:center; justify-content:flex-end; gap:6px; white-space:nowrap;">
                <a href="../product-detail.html?id=${p.id}" target="_blank" class="btn-action" title="Preview Live Storefront" style="padding:6px 9px;">
                  <i class="fa-solid fa-eye"></i>
                </a>
                <button class="btn-action btn-action-primary edit-product-btn" data-id="${p.id}" title="Edit Creation" style="padding:6px 10px;">
                  <i class="fa-solid fa-pen-to-square"></i> Edit
                </button>
                <button class="btn-action btn-action-danger delete-product-btn" data-id="${p.id}" data-title="${title}" title="Delete Creation" style="padding:6px 9px;">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join("");

      // Attach Edit Events
      tableBody.querySelectorAll(".edit-product-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          const targetProduct = this.products.find(p => p.id === id || String(p.id) === String(id));
          if (targetProduct) {
            this.openProductModal(targetProduct);
          }
        });
      });

      // Attach Delete Events
      tableBody.querySelectorAll(".delete-product-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          const title = btn.dataset.title;
          this.deleteProduct(id, title, loadAndRender);
        });
      });
    };

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        currentQuery = e.target.value;
        render(this.products);
      });
    }

    if (catSelect) {
      catSelect.addEventListener("change", (e) => {
        currentCategory = e.target.value;
        render(this.products);
      });
    }

    // Modal Events
    if (openAddBtn) {
      openAddBtn.addEventListener("click", () => this.openProductModal(null));
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.closeProductModal());
    }
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => this.closeProductModal());
    }
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) this.closeProductModal();
      });
    }

    // Live Image Preview in Modal
    if (imageInput && imagePreview) {
      imageInput.addEventListener("input", (e) => {
        const val = e.target.value.trim();
        if (val) {
          imagePreview.src = val.startsWith("http") || val.startsWith("/") || val.startsWith("../") ? val : `../${val}`;
        }
      });
    }

    // Form Submit Handler (Create & Update)
    if (modalForm) {
      modalForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        await this.handleProductSubmit(loadAndRender);
      });
    }

    // Initial Load
    await loadAndRender();
  },

  /**
   * Opens Add or Edit Product Modal
   */
  openProductModal(product = null) {
    const backdrop = document.getElementById("product-modal-backdrop");
    const titleEl = document.getElementById("product-modal-title");
    const idInput = document.getElementById("prod-id");
    const titleInput = document.getElementById("prod-title");
    const catSelect = document.getElementById("prod-category");
    const subInput = document.getElementById("prod-subcategory");
    const priceInput = document.getElementById("prod-price");
    const origPriceInput = document.getElementById("prod-original-price");
    const imageInput = document.getElementById("prod-image");
    const imagePreview = document.getElementById("prod-image-preview");
    const badgeInput = document.getElementById("prod-badge");
    const ratingInput = document.getElementById("prod-rating");
    const descTextarea = document.getElementById("prod-description");

    if (!backdrop) return;

    if (product) {
      // Edit Mode
      if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-pen-to-square" style="color:var(--admin-accent);"></i> Edit Haute Creation`;
      if (idInput) idInput.value = product.id;
      if (titleInput) titleInput.value = product.title || product.name || "";
      if (catSelect) catSelect.value = (product.category || "handbags").toLowerCase();
      if (subInput) subInput.value = product.subcategory || "";
      if (priceInput) priceInput.value = product.price || "";
      if (origPriceInput) origPriceInput.value = product.originalPrice || "";
      if (imageInput) imageInput.value = product.image || "";
      if (badgeInput) badgeInput.value = product.badge || "";
      if (ratingInput) ratingInput.value = product.rating || "5.0";
      if (descTextarea) descTextarea.value = product.description || "";

      if (imagePreview) {
        imagePreview.src = product.image ? `../${product.image}` : "../Images/Handbags/istockphoto-1271796113-1024x1024.jpg";
      }
    } else {
      // Create Mode
      if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-circle-plus" style="color:var(--admin-accent);"></i> Add New Haute Creation`;
      if (idInput) idInput.value = "";
      if (titleInput) titleInput.value = "";
      if (catSelect) catSelect.value = "handbags";
      if (subInput) subInput.value = "Haute Leather";
      if (priceInput) priceInput.value = "";
      if (origPriceInput) origPriceInput.value = "";
      if (imageInput) imageInput.value = "Images/Handbags/istockphoto-1271796113-1024x1024.jpg";
      if (badgeInput) badgeInput.value = "New Arrival";
      if (ratingInput) ratingInput.value = "5.0";
      if (descTextarea) descTextarea.value = "";

      if (imagePreview) {
        imagePreview.src = "../Images/Handbags/istockphoto-1271796113-1024x1024.jpg";
      }
    }

    backdrop.style.display = "flex";
    setTimeout(() => backdrop.classList.add("active"), 10);
  },

  /**
   * Closes Modal
   */
  closeProductModal() {
    const backdrop = document.getElementById("product-modal-backdrop");
    if (!backdrop) return;
    backdrop.classList.remove("active");
    setTimeout(() => backdrop.style.display = "none", 250);
  },

  /**
   * Handles Form Submission for Create & Update in Firestore
   */
  async handleProductSubmit(onSuccess) {
    const idInput = document.getElementById("prod-id");
    const titleInput = document.getElementById("prod-title");
    const catSelect = document.getElementById("prod-category");
    const subInput = document.getElementById("prod-subcategory");
    const priceInput = document.getElementById("prod-price");
    const origPriceInput = document.getElementById("prod-original-price");
    const imageInput = document.getElementById("prod-image");
    const badgeInput = document.getElementById("prod-badge");
    const ratingInput = document.getElementById("prod-rating");
    const descTextarea = document.getElementById("prod-description");
    const submitBtn = document.getElementById("save-product-submit-btn");

    const id = idInput ? idInput.value.trim() : "";
    const title = titleInput ? titleInput.value.trim() : "";
    const category = catSelect ? catSelect.value.toLowerCase() : "handbags";
    const subcategory = subInput ? subInput.value.trim() : (category === "perfumes" ? "Extrait de Parfum" : "Haute Leather");
    const price = priceInput ? parseFloat(priceInput.value) : 0;
    const originalPrice = origPriceInput && origPriceInput.value ? parseFloat(origPriceInput.value) : null;
    const image = imageInput ? imageInput.value.trim() : "";
    const badge = badgeInput ? badgeInput.value.trim() : "";
    const rating = ratingInput ? parseFloat(ratingInput.value) || 5.0 : 5.0;
    const description = descTextarea ? descTextarea.value.trim() : "";

    // Client-side Validation
    if (!title) {
      this.showToast("Please specify the creation title.", "error");
      return;
    }
    if (isNaN(price) || price <= 0) {
      this.showToast("Please enter a valid atelier price.", "error");
      return;
    }
    if (!image) {
      this.showToast("Please provide an image relative path or URL.", "error");
      return;
    }
    if (!description) {
      this.showToast("Please enter a luxury description for this piece.", "error");
      return;
    }

    const payload = {
      title,
      name: title,
      category,
      subcategory,
      price,
      originalPrice,
      image,
      gallery: [image],
      badge,
      rating,
      reviewsCount: 28,
      description,
      updatedAt: new Date().toISOString()
    };

    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Saving to Collection...`;
    }

    try {
      if (typeof firebase !== "undefined" && firebase.firestore) {
        const db = firebase.firestore();

        if (id) {
          // Update Existing Product
          await db.collection("products").doc(id).set(payload, { merge: true });
          this.showToast(`Creation "${title}" updated successfully!`, "success");
        } else {
          // Create New Product
          payload.createdAt = firebase.firestore.FieldValue ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString();
          const docRef = await db.collection("products").add(payload);
          this.showToast(`New creation "${title}" added to Maison catalog!`, "success");
        }
      } else {
        // Local simulation fallback
        if (id) {
          const idx = this.products.findIndex(p => p.id === id);
          if (idx !== -1) this.products[idx] = { ...this.products[idx], ...payload };
          this.showToast(`Creation "${title}" updated!`, "success");
        } else {
          const newId = "prod_" + Date.now();
          this.products.unshift({ id: newId, ...payload });
          this.showToast(`New creation "${title}" added!`, "success");
        }
      }

      // Invalidate app-wide cache so customer storefront updates instantly!
      this.invalidateProductCache();
      this.closeProductModal();

      if (onSuccess) await onSuccess();
    } catch (err) {
      console.error("Product save error:", err);
      this.showToast(`Error saving creation: ${err.message}`, "error");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  },

  /**
   * Deletes Product from Firestore and updates table
   */
  async deleteProduct(productId, productTitle, onSuccess) {
    if (!confirm(`Are you sure you wish to remove "${productTitle}" from the Maison collection catalog? This cannot be undone.`)) {
      return;
    }

    try {
      if (typeof firebase !== "undefined" && firebase.firestore) {
        const db = firebase.firestore();
        await db.collection("products").doc(productId).delete();
      }

      // Remove from in-memory list
      this.products = this.products.filter(p => p.id !== productId && String(p.id) !== String(productId));

      // Invalidate app-wide cache so customer storefront reflects deletion immediately
      this.invalidateProductCache();

      this.showToast(`Creation "${productTitle}" has been removed.`, "info");

      if (onSuccess) await onSuccess();
    } catch (err) {
      console.error("Delete product error:", err);
      this.showToast(`Failed to delete creation: ${err.message}`, "error");
    }
  },

  /**
   * 3. Orders Page Controller & Inspector
   */
  async initOrdersPage() {
    const tableBody = document.getElementById("admin-orders-table-tbody");
    const searchInput = document.getElementById("admin-order-search");
    const statusSelect = document.getElementById("admin-order-status-filter");
    const countBadge = document.getElementById("admin-orders-total-count");

    // Modal elements
    const modalBackdrop = document.getElementById("order-modal-backdrop");
    const closeBtn = document.getElementById("close-order-modal-btn");
    const footerCloseBtn = document.getElementById("modal-close-footer-btn");
    const updateStatusBtn = document.getElementById("modal-update-status-btn");
    const statusDropdown = document.getElementById("modal-order-status-select");

    const orders = await this.fetchOrders();

    let currentQuery = "";
    let currentStatus = "all";

    const render = () => {
      if (!tableBody) return;
      let filtered = [...this.orders];

      if (currentStatus !== "all") {
        filtered = filtered.filter(o => (o.status || "").toLowerCase() === currentStatus.toLowerCase());
      }

      if (currentQuery.trim()) {
        const q = currentQuery.toLowerCase().trim();
        filtered = filtered.filter(o => 
          (o.orderNumber && o.orderNumber.toLowerCase().includes(q)) ||
          (o.id && o.id.toLowerCase().includes(q)) ||
          (o.customer && o.customer.name && o.customer.name.toLowerCase().includes(q)) ||
          (o.customer && o.customer.email && o.customer.email.toLowerCase().includes(q))
        );
      }

      if (countBadge) countBadge.textContent = `${filtered.length} orders`;

      if (filtered.length === 0) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="7" style="text-align:center; padding:60px 20px; color:var(--admin-text-subtle);">
              <div style="font-size:2rem; color:var(--admin-accent); margin-bottom:10px;"><i class="fa-solid fa-box-open"></i></div>
              <div style="font-size:1rem; font-weight:600; color:#FFF; margin-bottom:4px;">No Orders Recorded</div>
              <div style="font-size:0.82rem;">No client acquisitions match your current filter selection.</div>
            </td>
          </tr>
        `;
        return;
      }

      tableBody.innerHTML = filtered.map(order => {
        const custName = (order.customer && (order.customer.name || order.customer.fullName)) || "Distinguished Client";
        const custEmail = (order.customer && order.customer.email) || "client@luxeaura.com";
        const itemCount = order.items ? order.items.reduce((s, i) => s + (Number(i.quantity) || 1), 0) : 1;
        const status = order.status || "Pending";
        const statusClass = `status-${status.toLowerCase()}`;
        const itemsSummary = order.items && order.items.length > 0 
          ? order.items.map(i => `${i.title || i.name} (x${i.quantity || 1})`).join(", ")
          : "Haute Selection";

        return `
          <tr data-order-id="${order.id}">
            <td>
              <span style="font-family:var(--font-mono); font-weight:700; color:var(--admin-accent);">#${order.orderNumber || order.id}</span>
            </td>
            <td>
              <div style="font-weight:600; color:#FFF;">${custName}</div>
              <div style="font-size:0.75rem; color:var(--admin-text-subtle);">${custEmail}</div>
            </td>
            <td>
              <div style="font-weight:500; color:var(--admin-text-main);">${itemCount} ${itemCount === 1 ? 'item' : 'items'}</div>
              <div style="font-size:0.75rem; color:var(--admin-text-subtle); max-width:220px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${itemsSummary}">${itemsSummary}</div>
            </td>
            <td style="font-weight:700; color:#FFF;">${this.formatPrice(order.total)}</td>
            <td>
              <span class="status-pill ${statusClass}" id="row-status-${order.id}">
                <span class="status-dot"></span>
                ${status}
              </span>
            </td>
            <td style="color:var(--admin-text-muted); font-size:0.82rem;">${this.formatDate(order.createdAt)}</td>
            <td>
              <button class="btn-action view-order-details-btn" data-id="${order.id}">
                <i class="fa-solid fa-eye"></i> View Order
              </button>
            </td>
          </tr>
        `;
      }).join("");

      // Attach Click Listeners
      tableBody.querySelectorAll(".view-order-details-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          this.openOrderModal(btn.dataset.id);
        });
      });
    };

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        currentQuery = e.target.value;
        render();
      });
    }

    if (statusSelect) {
      statusSelect.addEventListener("change", (e) => {
        currentStatus = e.target.value;
        render();
      });
    }

    // Modal Events
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.closeOrderModal());
    }
    if (footerCloseBtn) {
      footerCloseBtn.addEventListener("click", () => this.closeOrderModal());
    }
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) this.closeOrderModal();
      });
    }

    // Update Status Action
    if (updateStatusBtn && statusDropdown) {
      updateStatusBtn.addEventListener("click", async () => {
        const orderId = document.getElementById("modal-order-id").value;
        const newStatus = statusDropdown.value;
        await this.updateOrderStatus(orderId, newStatus, render);
      });
    }

    render();
  },

  /**
   * Opens Order Details Modal with full client breakdown
   */
  openOrderModal(orderId) {
    const backdrop = document.getElementById("order-modal-backdrop");
    const orderIdInput = document.getElementById("modal-order-id");
    const titleEl = document.getElementById("modal-order-ref-title");
    const badgeEl = document.getElementById("modal-order-badge");
    const clientName = document.getElementById("modal-client-name");
    const clientEmail = document.getElementById("modal-client-email");
    const clientPhone = document.getElementById("modal-client-phone");
    const orderDate = document.getElementById("modal-order-date");
    const clientAddress = document.getElementById("modal-client-address");
    const itemsCount = document.getElementById("modal-items-count");
    const itemsContainer = document.getElementById("modal-order-items-container");
    const subtotalEl = document.getElementById("modal-order-subtotal");
    const totalEl = document.getElementById("modal-order-total");
    const statusSelect = document.getElementById("modal-order-status-select");

    const order = this.orders.find(o => o.id === orderId || String(o.id) === String(orderId) || o.orderNumber === orderId);
    if (!order || !backdrop) return;

    if (orderIdInput) orderIdInput.value = order.id;

    // Header & Badge
    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-box-archive" style="color:var(--admin-accent);"></i> Order #${order.orderNumber || order.id}`;
    
    const status = order.status || "Pending";
    const statusClass = `status-${status.toLowerCase()}`;
    if (badgeEl) {
      badgeEl.className = `status-pill ${statusClass}`;
      badgeEl.innerHTML = `<span class="status-dot"></span> ${status}`;
    }

    // Customer details
    const cust = order.customer || {};
    if (clientName) clientName.textContent = cust.name || cust.fullName || "VIP Patron";
    if (clientEmail) clientEmail.textContent = cust.email || "client@luxeaura.com";
    if (clientPhone) clientPhone.textContent = cust.phone || "+1 (800) 555-AURA";
    if (orderDate) orderDate.textContent = this.formatDate(order.createdAt);

    // Address
    if (clientAddress) {
      const addr = cust.address || "1480 Avenue Montaigne, Penthouse 4B";
      const city = cust.city || "Paris";
      const postal = cust.postalCode || cust.zip || "75008";
      const country = cust.country || "France";
      clientAddress.innerHTML = `
        <div><strong>${cust.name || cust.fullName || "VIP Patron"}</strong></div>
        <div>${addr}</div>
        <div>${city}, ${postal}</div>
        <div>${country}</div>
      `;
    }

    // Line items
    const items = order.items || [];
    if (itemsCount) itemsCount.textContent = items.reduce((s, i) => s + (Number(i.quantity) || 1), 0);

    if (itemsContainer) {
      if (items.length === 0) {
        itemsContainer.innerHTML = `<div style="padding:16px; text-align:center; color:var(--admin-text-subtle);">No item details available.</div>`;
      } else {
        itemsContainer.innerHTML = items.map(item => {
          const title = item.title || item.name || "Haute Piece";
          const qty = Number(item.quantity) || 1;
          const price = Number(item.price) || 0;
          const itemTotal = qty * price;
          const img = item.image || "Images/Handbags/istockphoto-1271796113-1024x1024.jpg";

          return `
            <div class="order-item-row">
              <div style="display:flex; align-items:center; gap:12px;">
                <img src="../${img}" alt="${title}" class="product-thumb" style="width:40px; height:40px;" onerror="this.src='../Images/Handbags/istockphoto-1271796113-1024x1024.jpg'">
                <div>
                  <div style="font-weight:600; color:#FFF; font-size:0.88rem;">${title}</div>
                  <div style="font-size:0.75rem; color:var(--admin-text-subtle);">Qty: ${qty} × ${this.formatPrice(price)}</div>
                </div>
              </div>
              <div style="font-weight:700; color:#FFF; font-size:0.92rem;">
                ${this.formatPrice(itemTotal)}
              </div>
            </div>
          `;
        }).join("");
      }
    }

    // Totals
    const total = Number(order.total) || 0;
    if (subtotalEl) subtotalEl.textContent = this.formatPrice(total);
    if (totalEl) totalEl.textContent = this.formatPrice(total);

    // Status Dropdown
    if (statusSelect) {
      // Normalize to Title Case
      const normalizedStatus = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
      statusSelect.value = normalizedStatus;
    }

    backdrop.style.display = "flex";
    setTimeout(() => backdrop.classList.add("active"), 10);
  },

  /**
   * Closes Order Modal
   */
  closeOrderModal() {
    const backdrop = document.getElementById("order-modal-backdrop");
    if (!backdrop) return;
    backdrop.classList.remove("active");
    setTimeout(() => backdrop.style.display = "none", 250);
  },

  /**
   * Updates Order Status in Cloud Firestore and in-memory list
   */
  async updateOrderStatus(orderId, newStatus, onComplete) {
    const updateBtn = document.getElementById("modal-update-status-btn");
    const badgeEl = document.getElementById("modal-order-badge");
    const originalHtml = updateBtn ? updateBtn.innerHTML : "";

    if (updateBtn) {
      updateBtn.disabled = true;
      updateBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Updating Status...`;
    }

    try {
      if (typeof firebase !== "undefined" && firebase.firestore) {
        const db = firebase.firestore();
        await db.collection("orders").doc(orderId).set({
          status: newStatus,
          updatedAt: new Date().toISOString()
        }, { merge: true });
      }

      // Update in-memory order
      const target = this.orders.find(o => o.id === orderId || String(o.id) === String(orderId));
      if (target) {
        target.status = newStatus;
      }

      // Update in localStorage order history if present
      try {
        const localHistory = JSON.parse(localStorage.getItem("luxeaura_orders_history") || "[]");
        const idx = localHistory.findIndex(o => o.id === orderId || o.orderNumber === orderId);
        if (idx !== -1) {
          localHistory[idx].status = newStatus;
          localStorage.setItem("luxeaura_orders_history", JSON.stringify(localHistory));
        }
      } catch (e) {}

      // Update badge in modal immediately
      const statusClass = `status-${newStatus.toLowerCase()}`;
      if (badgeEl) {
        badgeEl.className = `status-pill ${statusClass}`;
        badgeEl.innerHTML = `<span class="status-dot"></span> ${newStatus}`;
      }

      // Show toast
      this.showToast(`Order #${target ? (target.orderNumber || target.id) : orderId} status changed to ${newStatus}`, "success");

      // Re-render table row without full page refresh
      if (onComplete) onComplete();
    } catch (err) {
      console.error("Error updating order status:", err);
      this.showToast(`Failed to update status: ${err.message}`, "error");
    } finally {
      if (updateBtn) {
        updateBtn.disabled = false;
        updateBtn.innerHTML = originalHtml;
      }
    }
  }
};

window.AdminDashboard = AdminDashboard;

