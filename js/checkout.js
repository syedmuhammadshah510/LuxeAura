/**
 * LuxeAura Checkout & Order Controller
 * Handles Form Validation, Discount Codes, Dynamic Subtotal Calculations,
 * and Async Order Submission ready for Firestore integration.
 */

document.addEventListener("DOMContentLoaded", () => {
  initCheckout();
});

let appliedDiscount = 0; // percentage (e.g., 0.25 for 25%)
let appliedPromoCode = "";
let selectedShippingCost = 0;

function initCheckout() {
  // Protect Checkout route: require authenticated member
  if (window.AuthService && !AuthService.requireAuth("Please sign in to your LuxeAura account to proceed with your order.")) {
    return;
  }

  const user = AuthService ? AuthService.getCurrentUser() : null;
  if (user) {
    const nameInput = document.getElementById("cust-name");
    const emailInput = document.getElementById("cust-email");
    if (nameInput && !nameInput.value && user.displayName) {
      nameInput.value = user.displayName;
    }
    if (emailInput && !emailInput.value && user.email) {
      emailInput.value = user.email;
    }
  }

  const cart = Store.cart;
  if (!cart || cart.length === 0) {
    // If cart is empty, show empty state or redirect
    const checkoutContainer = document.getElementById("checkout-content-grid");
    if (checkoutContainer) {
      checkoutContainer.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:80px 20px;">
          <div style="font-size:3rem; color:var(--gold-primary); margin-bottom:16px;"><i class="fa-solid fa-bag-shopping"></i></div>
          <h2 class="section-title">Your Shopping Bag is Empty</h2>
          <p class="section-description">Please choose a handbag or fragrance from our catalog before checking out.</p>
          <a href="shop.html" class="btn btn-primary" style="margin-top:24px;">Browse Catalog</a>
        </div>
      `;
      return;
    }
  }

  renderCheckoutSummary();
  initPromoCode();
  initShippingOptions();
  initCheckoutForm();
}

function renderCheckoutSummary() {
  const itemsContainer = document.getElementById("checkout-items-list");
  const subtotalEl = document.getElementById("checkout-subtotal-val");
  const shippingEl = document.getElementById("checkout-shipping-val");
  const discountRow = document.getElementById("checkout-discount-row");
  const discountEl = document.getElementById("checkout-discount-val");
  const taxEl = document.getElementById("checkout-tax-val");
  const totalEl = document.getElementById("checkout-total-val");
  const placeOrderTotalEl = document.getElementById("place-order-btn-total");

  if (!itemsContainer) return;

  const items = Store.cart;
  const subtotal = Store.getCartTotal();

  // Render items
  itemsContainer.innerHTML = items.map(item => {
    const itemSubtotal = item.price * item.quantity;
    return `
      <div class="checkout-item-row" style="display:grid; grid-template-columns:64px 1fr auto; gap:16px; align-items:center; padding:12px 0; border-bottom:1px solid var(--border-subtle);">
        <img src="${item.image}" alt="${item.name}" style="width:64px; height:72px; object-fit:cover; border-radius:var(--radius-sm); background:var(--bg-alt);">
        <div>
          <h4 style="font-family:var(--font-serif); font-size:1.05rem; font-weight:600; line-height:1.2; margin-bottom:3px;">${item.name}</h4>
          ${item.selectedOption ? `<div style="font-size:0.75rem; color:var(--text-muted);">${item.selectedOption}</div>` : ''}
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">Qty: <strong>${item.quantity}</strong> × ${Store.formatPrice(item.price)}</div>
        </div>
        <div style="font-family:var(--font-accent); font-weight:700; font-size:0.95rem; color:var(--text-primary);">
          ${Store.formatPrice(itemSubtotal)}
        </div>
      </div>
    `;
  }).join("");

  // Calculate Shipping (Complimentary if >= $250 or standard selected)
  let shippingCost = 0;
  if (selectedShippingCost > 0) {
    shippingCost = selectedShippingCost;
  } else if (subtotal >= 250) {
    shippingCost = 0;
  } else {
    shippingCost = 15;
  }

  // Calculate Discount
  let discountAmount = 0;
  if (appliedDiscount > 0) {
    discountAmount = subtotal * appliedDiscount;
    if (discountRow && discountEl) {
      discountRow.style.display = "flex";
      discountEl.textContent = `-${Store.formatPrice(discountAmount)} (${appliedPromoCode})`;
    }
  } else if (discountRow) {
    discountRow.style.display = "none";
  }

  // Calculate Estimated Tax (e.g. 5%)
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const tax = Math.round(taxableAmount * 0.05);

  // Grand Total
  const grandTotal = Math.max(0, taxableAmount + shippingCost + tax);

  if (subtotalEl) subtotalEl.textContent = Store.formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = shippingCost === 0 ? "Complimentary" : Store.formatPrice(shippingCost);
  if (taxEl) taxEl.textContent = Store.formatPrice(tax);
  if (totalEl) totalEl.textContent = Store.formatPrice(grandTotal);
  if (placeOrderTotalEl) placeOrderTotalEl.textContent = Store.formatPrice(grandTotal);
}

function initPromoCode() {
  const promoForm = document.getElementById("checkout-promo-form");
  const promoInput = document.getElementById("checkout-promo-input");
  const promoFeedback = document.getElementById("checkout-promo-feedback");

  if (!promoForm || !promoInput) return;

  promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = promoInput.value.trim().toUpperCase();

    if (code === "LUXE25") {
      appliedDiscount = 0.25;
      appliedPromoCode = "LUXE25 (25% Off)";
      if (promoFeedback) {
        promoFeedback.innerHTML = `<span style="color:#27AE60; font-size:0.8rem; font-weight:600;"><i class="fa-solid fa-circle-check"></i> Code LUXE25 Applied! 25% discount activated.</span>`;
      }
      Store.showToast("Promo Code LUXE25 applied successfully!", "success");
    } else if (code === "LUXE15") {
      appliedDiscount = 0.15;
      appliedPromoCode = "LUXE15 (15% Off)";
      if (promoFeedback) {
        promoFeedback.innerHTML = `<span style="color:#27AE60; font-size:0.8rem; font-weight:600;"><i class="fa-solid fa-circle-check"></i> Code LUXE15 Applied! 15% VIP discount activated.</span>`;
      }
      Store.showToast("Promo Code LUXE15 applied successfully!", "success");
    } else {
      if (promoFeedback) {
        promoFeedback.innerHTML = `<span style="color:#C0392B; font-size:0.8rem;"><i class="fa-solid fa-circle-xmark"></i> Invalid or expired invitation code.</span>`;
      }
      Store.showToast("Invalid promo code. Try LUXE25 or LUXE15", "warning");
    }

    renderCheckoutSummary();
  });
}

function initShippingOptions() {
  const shippingRadios = document.querySelectorAll("input[name='shippingMethod']");
  shippingRadios.forEach(radio => {
    radio.addEventListener("change", (e) => {
      selectedShippingCost = parseFloat(e.target.value) || 0;
      renderCheckoutSummary();
    });
  });
}

function initCheckoutForm() {
  const form = document.getElementById("checkout-order-form");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Client-side validation
    const fullName = document.getElementById("cust-name")?.value.trim();
    const email = document.getElementById("cust-email")?.value.trim();
    const phone = document.getElementById("cust-phone")?.value.trim();
    const address = document.getElementById("cust-address")?.value.trim();
    const city = document.getElementById("cust-city")?.value.trim();
    const state = document.getElementById("cust-state")?.value.trim();
    const zip = document.getElementById("cust-zip")?.value.trim();
    const country = document.getElementById("cust-country")?.value || "United States";
    const shippingMethod = document.querySelector("input[name='shippingMethod']:checked")?.dataset.name || "Express Courier";

    if (!fullName || !email || !phone || !address || !city || !state || !zip) {
      Store.showToast("Please fill in all required shipping and contact details.", "warning");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Store.showToast("Please enter a valid email address.", "warning");
      return;
    }

    const items = [...Store.cart];
    const subtotal = Store.getCartTotal();
    const discountAmount = appliedDiscount > 0 ? subtotal * appliedDiscount : 0;
    const taxable = Math.max(0, subtotal - discountAmount);
    const tax = Math.round(taxable * 0.05);
    const shippingCost = selectedShippingCost > 0 ? selectedShippingCost : (subtotal >= 250 ? 0 : 15);
    const total = taxable + shippingCost + tax;

    const user = AuthService ? AuthService.getCurrentUser() : null;

    // Construct structured order payload for Firestore orders collection
    const orderPayload = {
      customer: {
        name: fullName,
        fullName: fullName,
        email: email,
        phone: phone
      },
      userId: user ? user.uid : null,
      shippingAddress: {
        address,
        apt: document.getElementById("cust-apt")?.value.trim() || "",
        city,
        state,
        zip,
        country
      },
      shippingMethod,
      shippingCost,
      items: items.map(item => ({
        productId: item.id || "",
        title: item.name || item.title || "",
        name: item.name || item.title || "",
        image: item.image || "",
        selectedOption: item.selectedOption || "",
        price: Number(item.price),
        quantity: Number(item.quantity),
        subtotal: Number(item.price) * Number(item.quantity)
      })),
      pricing: {
        subtotal,
        discount: discountAmount,
        promoCode: appliedPromoCode,
        tax,
        total
      },
      total,
      subtotal,
      discount: discountAmount,
      promoCode: appliedPromoCode
    };

    // UI Loading state
    const submitBtn = document.getElementById("place-order-btn");
    const originalBtnText = submitBtn ? submitBtn.innerHTML : "";
    const alertBox = document.getElementById("checkout-alert");
    const alertMsg = document.getElementById("checkout-alert-msg");

    if (alertBox) alertBox.style.display = "none";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Securing Your Haute Order in Atelier...`;
    }

    try {
      // Create order in Cloud Firestore 'orders' collection
      const confirmedOrder = await OrderService.createOrder(orderPayload);

      Store.showToast("Your Haute Order has been confirmed in our atelier!", "success");

      // Redirect to confirmation page
      setTimeout(() => {
        window.location.href = "confirmation.html";
      }, 1000);
    } catch (err) {
      console.error("Order processing error:", err);
      const friendlyMsg = err.message || "An unexpected error occurred while confirming your order. Please retry.";
      
      // Inline error display
      if (alertBox && alertMsg) {
        alertMsg.textContent = friendlyMsg;
        alertBox.style.display = "flex";
        alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      Store.showToast(friendlyMsg, "warning");

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    }
  });
}
