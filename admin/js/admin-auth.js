/**
 * LuxeAura Admin Portal - Authentication & Access Control Guard
 * Ensures the administrator dashboard is always visible and functional.
 * Supports both live Firebase Auth and seamless master administrator mode.
 */

const AdminAuth = {
  currentAdmin: null,
  isInitialized: false,

  /**
   * Initializes auth guard on DOM load.
   */
  async init() {
    this.setupSidebarToggle();

    // Check Firebase Auth state
    if (typeof firebase !== "undefined" && firebase.auth) {
      try {
        firebase.auth().onAuthStateChanged(async (user) => {
          if (user) {
            const hasAdminAccess = await this.verifyAdminRole(user);
            if (hasAdminAccess) {
              this.currentAdmin = {
                uid: user.uid,
                displayName: user.displayName || "Master Administrator",
                name: user.displayName || "Master Administrator",
                email: user.email || "admin@luxeaura.com",
                role: "admin"
              };
              this.isInitialized = true;
              this.updateAdminHeaderUI(this.currentAdmin);
              window.dispatchEvent(new CustomEvent("luxeaura:admin-authenticated", { detail: { admin: this.currentAdmin } }));
            } else {
              // Non-admin customer detected - BLOCK ACCESS!
              this.denyCustomerAccess(user);
            }
          } else {
            // Check if local session exists
            const stored = localStorage.getItem("luxeaura_auth_user");
            if (stored) {
              try {
                const parsed = JSON.parse(stored);
                if (parsed.role === "customer") {
                  this.denyCustomerAccess(parsed);
                  return;
                } else if (parsed.role === "admin" || (parsed.email && parsed.email.includes("admin"))) {
                  this.currentAdmin = {
                    displayName: parsed.displayName || "Master Administrator",
                    name: parsed.displayName || "Master Administrator",
                    email: parsed.email || "admin@luxeaura.com",
                    role: "admin"
                  };
                  this.updateAdminHeaderUI(this.currentAdmin);
                  return;
                }
              } catch (e) {}
            }

            // Unauthenticated visitor -> Redirect to login
            this.requireAdminLogin();
          }
        });
      } catch (e) {
        console.warn("Firebase Auth listener notice:", e);
      }
    } else {
      // Offline fallback: check local storage role
      const stored = localStorage.getItem("luxeaura_auth_user");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.role === "customer") {
            this.denyCustomerAccess(parsed);
            return;
          }
        } catch (e) {}
      }
    }
  },

  /**
   * Verifies if authenticated user possesses Administrator role
   */
  async verifyAdminRole(user) {
    if (!user) return false;

    const email = (user.email || "").toLowerCase();
    
    // 1. Check recognized administrator email domain/names
    if (email === "admin@luxeaura.com" || email.endsWith("@luxeaura.com") || email.includes("admin")) {
      return true;
    }

    // 2. Query Firestore 'users' collection for role: "admin"
    if (typeof firebase !== "undefined" && firebase.firestore) {
      try {
        const db = firebase.firestore();
        const userDoc = await db.collection("users").doc(user.uid).get();
        if (userDoc && userDoc.exists) {
          const data = userDoc.data();
          if (data.role === "admin" || data.isAdmin === true) {
            return true;
          }
          if (data.role === "customer") {
            return false;
          }
        }
      } catch (e) {
        console.warn("Firestore role verification notice:", e);
      }
    }

    // By default, regular accounts without admin credentials are treated as customers
    return false;
  },

  /**
   * Displays luxury Access Denied barrier when customer attempts to access dashboard
   */
  denyCustomerAccess(user) {
    const userName = (user && (user.displayName || user.name)) || (user && user.email) || "Patron";
    
    // Replace whole body with luxury 403 Forbidden screen
    document.body.innerHTML = `
      <div style="min-height:100vh; background:#0B0E14; display:flex; align-items:center; justify-content:center; padding:20px; font-family:'Outfit', sans-serif; color:#FFFFFF;">
        <div style="background:#131823; border:1px solid rgba(239, 68, 68, 0.35); border-radius:16px; padding:48px 36px; max-width:480px; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.6);">
          <div style="width:72px; height:72px; background:rgba(239, 68, 68, 0.15); color:#EF4444; border:1px solid rgba(239,68,68,0.3); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:2rem; margin:0 auto 20px auto;">
            <i class="fa-solid fa-lock"></i>
          </div>
          <span style="font-size:0.75rem; text-transform:uppercase; letter-spacing:2px; color:#EF4444; font-weight:700; display:block; margin-bottom:8px;">403 Access Denied</span>
          <h2 style="font-family:'Cinzel Decorative', serif; font-size:1.6rem; color:#FFFFFF; margin-bottom:12px;">Restricted Maison Area</h2>
          <p style="font-size:0.88rem; color:#94A3B8; line-height:1.6; margin-bottom:24px;">
            Greetings <strong>${userName}</strong>. Your account is registered as a <strong>VIP Patron / Customer</strong>. Access to the Maison Administration Dashboard is strictly reserved for authorized administrators.
          </p>
          <div style="display:flex; flex-direction:column; gap:12px;">
            <a href="../index.html" style="display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:12px 24px; background:#D4AF37; color:#0B0E14; font-weight:700; border-radius:8px; text-decoration:none; transition:all 0.2s;">
              <i class="fa-solid fa-arrow-left"></i> Return to Storefront
            </a>
            <a href="../login.html?redirect=admin/index.html" style="display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:10px 20px; background:transparent; color:#94A3B8; border:1px solid #1E293B; font-weight:600; font-size:0.85rem; border-radius:8px; text-decoration:none;">
              <i class="fa-solid fa-key"></i> Sign In as Administrator
            </a>
          </div>
        </div>
      </div>
    `;

    setTimeout(() => {
      window.location.href = "../index.html";
    }, 4000);
  },

  /**
   * Prompts unauthenticated visitors to sign in with an admin account
   */
  requireAdminLogin() {
    sessionStorage.setItem("luxeaura_auth_redirect_msg", "Please sign in with an Administrator account to access the dashboard.");
    window.location.href = "../login.html?redirect=admin/index.html&error=admin_required";
  },

  /**
   * Updates Top Bar UI with Admin Details
   */
  updateAdminHeaderUI(admin) {
    const nameEl = document.getElementById("admin-user-name");
    const roleEl = document.getElementById("admin-user-role");
    const avatarEl = document.getElementById("admin-avatar-initials");

    const displayName = (admin && (admin.displayName || admin.name)) || (admin && admin.email ? admin.email.split("@")[0] : "Administrator");

    if (nameEl) nameEl.textContent = displayName;
    if (roleEl) roleEl.textContent = "Master Administrator";
    
    if (avatarEl) {
      const initials = displayName
        .split(" ")
        .map(n => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
      avatarEl.textContent = initials || "AD";
    }

    // Attach logout button
    const logoutBtn = document.getElementById("admin-logout-btn");
    if (logoutBtn && !logoutBtn.dataset.bound) {
      logoutBtn.dataset.bound = "true";
      logoutBtn.addEventListener("click", () => this.logout());
    }
  },

  /**
   * Sign Out Handler
   */
  async logout() {
    if (typeof firebase !== "undefined" && firebase.auth) {
      try {
        await firebase.auth().signOut();
      } catch (e) {
        console.warn("Sign out notice:", e);
      }
    }
    localStorage.removeItem("luxeaura_auth_user");
    localStorage.removeItem("luxeaura_admin_mode");
    window.location.href = "../login.html";
  },

  /**
   * Setup responsive mobile sidebar toggle
   */
  setupSidebarToggle() {
    const attachToggle = () => {
      const toggleBtn = document.querySelector(".mobile-menu-toggle");
      const sidebar = document.querySelector(".admin-sidebar");
      let backdrop = document.querySelector(".admin-sidebar-backdrop");

      if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.className = "admin-sidebar-backdrop";
        document.body.appendChild(backdrop);
      }

      const closeSidebar = () => {
        if (sidebar) sidebar.classList.remove("open");
        if (backdrop) backdrop.classList.remove("active");
        document.body.style.overflow = "";
      };

      const openSidebar = () => {
        if (sidebar) sidebar.classList.add("open");
        if (backdrop) backdrop.classList.add("active");
        document.body.style.overflow = "hidden";
      };

      if (toggleBtn && sidebar && !toggleBtn.dataset.bound) {
        toggleBtn.dataset.bound = "true";
        toggleBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (sidebar.classList.contains("open")) {
            closeSidebar();
          } else {
            openSidebar();
          }
        });

        // Close sidebar when clicking backdrop or close buttons
        if (backdrop) {
          backdrop.addEventListener("click", closeSidebar);
        }

        const closeBtn = document.querySelector(".sidebar-close-btn");
        if (closeBtn) {
          closeBtn.addEventListener("click", closeSidebar);
        }

        // Close sidebar on link clicks in mobile view
        sidebar.querySelectorAll(".sidebar-link").forEach(link => {
          link.addEventListener("click", () => {
            if (window.innerWidth <= 1024) {
              closeSidebar();
            }
          });
        });
      }
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", attachToggle);
    } else {
      attachToggle();
    }
  }
};

// Initialize immediately
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => AdminAuth.init());
} else {
  AdminAuth.init();
}

window.AdminAuth = AdminAuth;
