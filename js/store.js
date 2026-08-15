/**
 * LuxeAura Store & State Management
 * Handles Cart, Wishlist, LocalStorage persistence, and UI events
 */

const Store = {
  CART_STORAGE_KEY: "luxeaura_cart_v1",
  WISHLIST_STORAGE_KEY: "luxeaura_wishlist_v1",

  // Cart State
  cart: [],
  wishlist: [],

  init() {
    this.loadCart();
    this.loadWishlist();
    this.updateBadges();
  },

  // Load from localStorage with auto-healing and sanitization
  loadCart() {
    try {
      const stored = localStorage.getItem(this.CART_STORAGE_KEY);
      const rawCart = stored ? JSON.parse(stored) : [];
      if (Array.isArray(rawCart)) {
        this.cart = rawCart.map(item => {
          if (!item || !item.id) return null;
          let product = null;
          if (typeof ProductService !== "undefined" && typeof ProductService.getProductById === "function") {
            product = ProductService.getProductById(item.id);
          }
          if (!product && typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
            product = PRODUCTS.find(p => p.id === item.id || String(p.id) === String(item.id));
          }

          const price = !isNaN(Number(item.price)) && Number(item.price) > 0 
            ? Number(item.price) 
            : (product ? Number(product.price) || 0 : 0);
          
          const name = item.name && item.name !== "undefined" 
            ? item.name 
            : (product ? (product.name || product.title || "Haute Creation") : "Haute Creation");

          const image = item.image && item.image !== "undefined" 
            ? item.image 
            : (product ? product.image : "Images/Handbags/istockphoto-1271796113-1024x1024.jpg");

          return {
            id: item.id,
            name: name,
            title: name,
            price: price,
            originalPrice: item.originalPrice || (product ? product.originalPrice : null),
            image: image,
            category: item.category || (product ? product.category : "handbags"),
            selectedOption: item.selectedOption || "",
            quantity: Math.max(1, Number(item.quantity) || 1)
          };
        }).filter(Boolean);
      } else {
        this.cart = [];
      }
    } catch (e) {
      console.warn("Could not load cart from localStorage", e);
      this.cart = [];
    }
  },

  saveCart() {
    try {
      localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(this.cart));
    } catch (e) {
      console.warn("Could not save cart to localStorage", e);
    }
    this.updateBadges();
    window.dispatchEvent(new CustomEvent("luxeaura:cart-updated", { detail: { cart: this.cart } }));
  },

  loadWishlist() {
    try {
      const stored = localStorage.getItem(this.WISHLIST_STORAGE_KEY);
      this.wishlist = stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.warn("Could not load wishlist from localStorage", e);
      this.wishlist = [];
    }
  },

  saveWishlist() {
    try {
      localStorage.setItem(this.WISHLIST_STORAGE_KEY, JSON.stringify(this.wishlist));
    } catch (e) {
      console.warn("Could not save wishlist to localStorage", e);
    }
    this.updateBadges();
    window.dispatchEvent(new CustomEvent("luxeaura:wishlist-updated", { detail: { wishlist: this.wishlist } }));
  },

  // Cart Methods
  addToCart(productId, quantity = 1, selectedOption = null) {
    if (!productId) return false;
    let product = null;
    if (typeof ProductService !== "undefined" && typeof ProductService.getProductById === "function") {
      product = ProductService.getProductById(productId);
    }
    if (!product && typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
      product = PRODUCTS.find(p => p.id === productId || String(p.id) === String(productId));
    }
    if (!product) {
      console.warn("Product not found for ID:", productId);
      return false;
    }

    const prodTitle = product.name || product.title || "Haute Creation";
    const prodPrice = Number(product.price) || 0;
    const prodImage = product.image || (product.gallery && product.gallery[0]) || "Images/Handbags/istockphoto-1271796113-1024x1024.jpg";
    const prodCategory = (product.category || "handbags").toLowerCase();

    // Use option name or default to first option
    let optionName = "";
    let itemPrice = prodPrice;

    if (selectedOption) {
      optionName = typeof selectedOption === "string" ? selectedOption : (selectedOption.name || selectedOption.size || "");
      if (selectedOption.price && !isNaN(Number(selectedOption.price))) {
        itemPrice = Number(selectedOption.price);
      }
    } else if (product.options && product.options.length > 0) {
      const def = product.options[0];
      optionName = def.name || def.size || "";
      if (def.price && !isNaN(Number(def.price))) {
        itemPrice = Number(def.price);
      }
    }

    const existingIndex = this.cart.findIndex(
      item => String(item.id) === String(productId) && (item.selectedOption || "") === optionName
    );

    const qty = Math.max(1, Number(quantity) || 1);

    if (existingIndex > -1) {
      this.cart[existingIndex].quantity = (Number(this.cart[existingIndex].quantity) || 0) + qty;
    } else {
      this.cart.push({
        id: product.id,
        name: prodTitle,
        title: prodTitle,
        price: itemPrice,
        originalPrice: product.originalPrice ? Number(product.originalPrice) : null,
        image: prodImage,
        category: prodCategory,
        selectedOption: optionName,
        quantity: qty
      });
    }

    this.saveCart();
    this.showToast(`Added "${prodTitle}" to your shopping bag.`, "success");
    return true;
  },

  updateQuantity(productId, selectedOption, delta) {
    const opt = selectedOption || "";
    let item = this.cart.find(i => String(i.id) === String(productId) && (i.selectedOption || "") === opt);
    if (!item) {
      item = this.cart.find(i => String(i.id) === String(productId));
    }
    if (!item) return;

    item.quantity = (Number(item.quantity) || 1) + delta;
    if (item.quantity <= 0) {
      this.removeFromCart(productId, selectedOption);
    } else {
      this.saveCart();
    }
  },

  removeFromCart(productId, selectedOption) {
    const opt = selectedOption || "";
    let index = this.cart.findIndex(i => String(i.id) === String(productId) && (i.selectedOption || "") === opt);
    
    if (index === -1) {
      index = this.cart.findIndex(i => String(i.id) === String(productId));
    }

    if (index > -1) {
      const removed = this.cart.splice(index, 1)[0];
      this.saveCart();
      const removedName = removed ? (removed.name || removed.title || "Item") : "Item";
      this.showToast(`Removed "${removedName}" from shopping bag.`, "info");
    }
  },

  clearCart() {
    this.cart = [];
    this.saveCart();
  },

  getCartTotal() {
    return this.cart.reduce((sum, item) => sum + ((Number(item.price) || 0) * (Number(item.quantity) || 1)), 0);
  },

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  },

  // Wishlist Methods
  toggleWishlist(productId) {
    if (!productId) return false;
    let product = null;
    if (typeof ProductService !== "undefined" && typeof ProductService.getProductById === "function") {
      product = ProductService.getProductById(productId);
    }
    if (!product && typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
      product = PRODUCTS.find(p => p.id === productId || String(p.id) === String(productId));
    }
    if (!product) return false;

    const prodName = product.name || product.title || "Haute Creation";
    const index = this.wishlist.indexOf(productId);
    let added = false;

    if (index > -1) {
      this.wishlist.splice(index, 1);
      this.showToast(`Removed "${prodName}" from Wishlist.`, "info");
    } else {
      this.wishlist.push(productId);
      this.showToast(`Saved "${prodName}" to your Wishlist.`, "success");
      added = true;
    }

    this.saveWishlist();
    return added;
  },

  isInWishlist(productId) {
    return this.wishlist.includes(productId);
  },

  getWishlistCount() {
    return this.wishlist.length;
  },

  // Format currency
  formatPrice(amount) {
    const num = Number(amount);
    const valid = !isNaN(num) && isFinite(num) ? num : 0;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(valid);
  },

  // Update navbar count badges
  updateBadges() {
    const cartCount = this.getCartCount();
    const wishlistCount = this.getWishlistCount();

    document.querySelectorAll(".cart-badge-count").forEach(badge => {
      badge.textContent = cartCount;
      badge.style.display = cartCount > 0 ? "inline-flex" : "none";
    });

    document.querySelectorAll(".wishlist-badge-count").forEach(badge => {
      badge.textContent = wishlistCount;
      badge.style.display = wishlistCount > 0 ? "inline-flex" : "none";
    });
  },

  // Toast notifications
  showToast(message, type = "success") {
    let container = document.getElementById("luxeaura-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "luxeaura-toast-container";
      container.className = "luxeaura-toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `luxe-toast luxe-toast-${type}`;

    let icon = "fa-check-circle";
    if (type === "info") icon = "fa-info-circle";
    if (type === "warning") icon = "fa-exclamation-circle";

    toast.innerHTML = `
      <div class="toast-icon"><i class="fa-solid ${icon}"></i></div>
      <div class="toast-content">
        <span class="toast-title">LuxeAura Concierge</span>
        <span class="toast-text">${message}</span>
      </div>
      <button class="toast-close" aria-label="Close">&times;</button>
    `;

    container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add("show");
    });

    const closeBtn = toast.querySelector(".toast-close");
    closeBtn.addEventListener("click", () => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    });

    setTimeout(() => {
      if (toast.parentElement) {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
      }
    }, 4000);
  }
};

/**
 * Order Service
 * Writes directly to Cloud Firestore 'orders' collection and returns Document ID
 */
const OrderService = {
  /**
   * Writes order document to Firestore 'orders' collection
   * Fields: customer (name, email, phone, address), userId, items, total, status: "Pending", createdAt
   */
  async createOrder(orderData) {
    let orderDocId = null;
    let completeOrder = null;

    try {
      if (typeof firebase !== "undefined" && firebase.firestore) {
        const db = firebase.firestore();

        const firestorePayload = {
          customer: {
            name: orderData.customer.name || orderData.customer.fullName || "",
            email: orderData.customer.email || "",
            phone: orderData.customer.phone || "",
            address: orderData.shippingAddress || {}
          },
          userId: orderData.userId || null,
          items: (orderData.items || []).map(item => ({
            productId: item.productId || item.id || "",
            title: item.title || item.name || "",
            price: Number(item.price) || 0,
            quantity: Number(item.quantity) || 1,
            image: item.image || "",
            selectedOption: item.selectedOption || ""
          })),
          total: Number(orderData.total || (orderData.pricing && orderData.pricing.total) || 0),
          subtotal: Number(orderData.subtotal || (orderData.pricing && orderData.pricing.subtotal) || 0),
          discount: Number(orderData.discount || (orderData.pricing && orderData.pricing.discount) || 0),
          promoCode: orderData.promoCode || (orderData.pricing && orderData.pricing.promoCode) || "",
          shippingMethod: orderData.shippingMethod || "Express Courier",
          status: "Pending",
          createdAt: firebase.firestore.FieldValue ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString()
        };

        const docRef = await db.collection("orders").add(firestorePayload);
        orderDocId = docRef.id;

        completeOrder = {
          ...firestorePayload,
          id: orderDocId,
          orderNumber: orderDocId, // Using real Firestore document ID as the order number!
          createdAtDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
        };
      }
    } catch (err) {
      console.error("Firestore order creation error:", err);
      throw new Error("Unable to save order to Cloud Firestore. Please verify your connection and try again.");
    }

    // Fallback if offline / mock mode
    if (!completeOrder) {
      const fallbackId = "LA-" + new Date().getFullYear() + "-" + Math.floor(10000 + Math.random() * 90000);
      completeOrder = {
        ...orderData,
        id: fallbackId,
        orderNumber: fallbackId,
        status: "Pending",
        createdAtDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
      };
    }

    // Save in sessionStorage for confirmation page display
    try {
      sessionStorage.setItem("luxeaura_latest_order", JSON.stringify(completeOrder));
      const history = JSON.parse(localStorage.getItem("luxeaura_orders_history") || "[]");
      history.unshift(completeOrder);
      localStorage.setItem("luxeaura_orders_history", JSON.stringify(history));
    } catch (e) {
      console.warn("Storage write notice:", e);
    }

    // Clear active shopping bag
    Store.clearCart();

    return completeOrder;
  },

  getLatestOrder() {
    try {
      const stored = sessionStorage.getItem("luxeaura_latest_order");
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  }
};

// Initialize on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  Store.init();
});

window.Store = Store;
window.OrderService = OrderService;

