/**
 * LuxeAura - Authentication Service & State Controller
 * Handles Firebase Auth (Sign Up, Login, Logout, onAuthStateChanged, Firestore User Sync),
 * Route Protection, and Navbar Auth UI Synchronization.
 */

const AuthService = {
  currentUser: null,
  isInitialized: false,

  init() {
    // Check if Firebase Auth is ready
    if (typeof firebase !== "undefined" && firebase.auth) {
      firebase.auth().onAuthStateChanged((user) => {
        this.currentUser = user;
        this.isInitialized = true;
        this.updateNavbarAuthUI(user);
        window.dispatchEvent(new CustomEvent("luxeaura:auth-state-changed", { detail: { user } }));
      });
    } else {
      // Local fallback for offline/simulated testing if Firebase scripts aren't loaded
      const stored = localStorage.getItem("luxeaura_auth_user");
      this.currentUser = stored ? JSON.parse(stored) : null;
      this.isInitialized = true;
      this.updateNavbarAuthUI(this.currentUser);
    }
  },

  /**
   * User Sign Up
   * Creates user in Firebase Auth, updates profile displayName, and writes to Firestore 'users' collection
   */
  async signUp(name, email, password, confirmPassword) {
    // Client-side validations
    if (!name || !name.trim()) {
      throw new Error("Please provide your full name.");
    }
    if (!email || !email.trim()) {
      throw new Error("Please provide a valid email address.");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      throw new Error("Please provide a valid email format (e.g. name@example.com).");
    }
    if (!password || password.length < 6) {
      throw new Error("Password must be at least 6 characters in length.");
    }
    if (password !== confirmPassword) {
      throw new Error("The passwords entered do not match. Please verify and re-enter.");
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    try {
      if (typeof firebase !== "undefined" && firebase.auth) {
        // 1. Create Firebase Auth user
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(trimmedEmail, password);
        const user = userCredential.user;

        // 2. Update Auth profile displayName
        if (user && user.updateProfile) {
          await user.updateProfile({
            displayName: trimmedName
          });
        }

        // 3. Store additional user info in Firestore 'users' collection
        if (typeof firebase.firestore !== "undefined") {
          try {
            await firebase.firestore().collection("users").doc(user.uid).set({
              uid: user.uid,
              displayName: trimmedName,
              email: trimmedEmail,
              createdAt: firebase.firestore.FieldValue ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString(),
              role: "customer"
            });
          } catch (dbErr) {
            console.warn("Firestore user record creation note:", dbErr);
          }
        }

        this.currentUser = user;
        localStorage.setItem("luxeaura_auth_user", JSON.stringify({
          uid: user.uid,
          displayName: trimmedName,
          email: trimmedEmail
        }));

        return user;
      } else {
        // Simulated local fallback
        const mockUser = {
          uid: "usr_" + Date.now(),
          displayName: trimmedName,
          email: trimmedEmail
        };
        this.currentUser = mockUser;
        localStorage.setItem("luxeaura_auth_user", JSON.stringify(mockUser));
        this.updateNavbarAuthUI(mockUser);
        return mockUser;
      }
    } catch (error) {
      throw new Error(this.getFriendlyErrorMessage(error));
    }
  },

  /**
   * User Login
   * Signs in user with email and password via Firebase Auth
   */
  async login(email, password) {
    if (!email || !email.trim()) {
      throw new Error("Please enter your email address.");
    }
    if (!password) {
      throw new Error("Please enter your password.");
    }

    const trimmedEmail = email.trim();

    try {
      if (typeof firebase !== "undefined" && firebase.auth) {
        const userCredential = await firebase.auth().signInWithEmailAndPassword(trimmedEmail, password);
        this.currentUser = userCredential.user;
        
        localStorage.setItem("luxeaura_auth_user", JSON.stringify({
          uid: userCredential.user.uid,
          displayName: userCredential.user.displayName || trimmedEmail.split("@")[0],
          email: userCredential.user.email
        }));

        return userCredential.user;
      } else {
        // Simulated fallback
        const mockUser = {
          uid: "usr_mock",
          displayName: trimmedEmail.split("@")[0],
          email: trimmedEmail
        };
        this.currentUser = mockUser;
        localStorage.setItem("luxeaura_auth_user", JSON.stringify(mockUser));
        this.updateNavbarAuthUI(mockUser);
        return mockUser;
      }
    } catch (error) {
      throw new Error(this.getFriendlyErrorMessage(error));
    }
  },

  /**
   * User Logout
   * Signs out from Firebase Auth and redirects to homepage
   */
  async logout() {
    try {
      if (typeof firebase !== "undefined" && firebase.auth) {
        await firebase.auth().signOut();
      }
    } catch (e) {
      console.warn("Sign out error:", e);
    }
    this.currentUser = null;
    localStorage.removeItem("luxeaura_auth_user");
    this.updateNavbarAuthUI(null);
    Store.showToast("You have been signed out from your LuxeAura account.", "info");
    
    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  },

  /**
   * Require Authentication Guard
   * Redirects unauthenticated visitors to login.html with a return redirect parameter
   */
  requireAuth(redirectMessage = "Please sign in to proceed to checkout.") {
    const user = this.getCurrentUser();
    if (!user) {
      const currentPath = window.location.pathname.split("/").pop() || "checkout.html";
      const fullRedirect = encodeURIComponent(currentPath + window.location.search);
      sessionStorage.setItem("luxeaura_auth_redirect_msg", redirectMessage);
      window.location.href = `login.html?redirect=${fullRedirect}`;
      return false;
    }
    return true;
  },

  getCurrentUser() {
    if (this.currentUser) return this.currentUser;
    try {
      const stored = localStorage.getItem("luxeaura_auth_user");
      if (stored) {
        this.currentUser = JSON.parse(stored);
        return this.currentUser;
      }
    } catch (e) {}
    return null;
  },

  /**
   * Updates Navbar Auth UI across all pages
   */
  updateNavbarAuthUI(user) {
    const authContainers = document.querySelectorAll(".auth-nav-container");
    
    authContainers.forEach(container => {
      if (user) {
        const displayName = user.displayName || (user.email ? user.email.split("@")[0] : "VIP Member");
        const firstName = displayName.split(" ")[0];
        
        container.innerHTML = `
          <div class="user-profile-menu" style="position:relative; display:inline-block;">
            <button class="action-btn user-menu-trigger" style="width:auto; padding:6px 14px; border-radius:var(--radius-full); background:var(--gold-soft); border:1px solid var(--border-gold); gap:8px; font-size:0.82rem; font-weight:600; color:var(--text-primary);">
              <i class="fa-solid fa-crown" style="color:var(--gold-dark); font-size:0.8rem;"></i>
              <span>${firstName}</span>
              <i class="fa-solid fa-chevron-down" style="font-size:0.68rem; color:var(--text-muted);"></i>
            </button>
            <div class="user-dropdown-menu" style="display:none; position:absolute; top:calc(100% + 8px); right:0; width:220px; background:#FFFFFF; border:1px solid var(--border-gold); border-radius:var(--radius-md); box-shadow:var(--shadow-lg); z-index:1100; padding:12px 0;">
              <div style="padding:8px 16px; border-bottom:1px solid var(--border-subtle); margin-bottom:6px;">
                <div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:1px; color:var(--gold-dark); font-weight:700;">LuxeAura Member</div>
                <div style="font-size:0.88rem; font-weight:600; color:var(--text-primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${displayName}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${user.email || ''}</div>
              </div>
              <a href="shop.html" style="display:flex; align-items:center; gap:10px; padding:8px 16px; font-size:0.85rem; color:var(--text-primary); transition:background 0.2s;" onmouseover="this.style.background='var(--bg-alt)'" onmouseout="this.style.background='transparent'">
                <i class="fa-solid fa-bag-shopping" style="color:var(--gold-dark); width:16px;"></i> My Catalog
              </a>
              <a href="checkout.html" style="display:flex; align-items:center; gap:10px; padding:8px 16px; font-size:0.85rem; color:var(--text-primary); transition:background 0.2s;" onmouseover="this.style.background='var(--bg-alt)'" onmouseout="this.style.background='transparent'">
                <i class="fa-solid fa-credit-card" style="color:var(--gold-dark); width:16px;"></i> Express Checkout
              </a>
              <div style="border-top:1px solid var(--border-subtle); margin-top:6px; padding-top:6px;">
                <button id="nav-logout-btn" style="width:100%; text-align:left; display:flex; align-items:center; gap:10px; padding:8px 16px; font-size:0.85rem; color:#C0392B; transition:background 0.2s; cursor:pointer;" onmouseover="this.style.background='var(--bg-alt)'" onmouseout="this.style.background='transparent'">
                  <i class="fa-solid fa-arrow-right-from-bracket" style="width:16px;"></i> Sign Out
                </button>
              </div>
            </div>
          </div>
        `;

        // Attach dropdown toggles
        const trigger = container.querySelector(".user-menu-trigger");
        const dropdown = container.querySelector(".user-dropdown-menu");
        const logoutBtn = container.querySelector("#nav-logout-btn");

        if (trigger && dropdown) {
          trigger.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = dropdown.style.display === "block";
            dropdown.style.display = isOpen ? "none" : "block";
          });

          document.addEventListener("click", () => {
            dropdown.style.display = "none";
          });
        }

        if (logoutBtn) {
          logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            AuthService.logout();
          });
        }
      } else {
        container.innerHTML = `
          <a href="login.html" class="action-btn" title="Sign In" aria-label="Sign In" style="width:auto; padding:6px 12px; gap:6px; font-family:var(--font-accent); font-size:0.82rem; font-weight:600; color:var(--text-primary); white-space:nowrap; display:inline-flex; align-items:center;">
            <i class="fa-regular fa-user"></i>
            <span class="auth-btn-text" style="text-transform:uppercase; letter-spacing:1px; white-space:nowrap;">Sign In</span>
          </a>
        `;
      }
    });

    // Hide or show Admin dashboard links in navbar based on role
    const adminNavLinks = document.querySelectorAll(".admin-nav-link, a[href*='admin/index.html']");
    const isCustomer = user && user.email && !user.email.endsWith("@luxeaura.com") && !user.email.includes("admin");

    adminNavLinks.forEach(link => {
      if (isCustomer) {
        link.style.display = "none";
      } else {
        link.style.display = "";
      }
    });

    // Also update mobile drawer auth link
    const mobileAuthLink = document.getElementById("mobile-drawer-auth-link");
    if (mobileAuthLink) {
      if (user) {
        const name = user.displayName || user.email.split("@")[0];
        mobileAuthLink.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
            <span>Hi, ${name}</span>
            <button onclick="AuthService.logout()" style="font-size:0.8rem; color:#C0392B; font-weight:600; text-transform:uppercase; background:none; border:none; cursor:pointer;">Sign Out</button>
          </div>
        `;
      } else {
        mobileAuthLink.innerHTML = `
          <a href="login.html" class="mobile-nav-link">Sign In / Register <i class="fa-solid fa-chevron-right" style="font-size:0.9rem;"></i></a>
        `;
      }
    }
  },

  /**
   * Translates raw Firebase Error Codes into friendly luxury-toned explanations
   */
  getFriendlyErrorMessage(error) {
    if (!error) return "An unexpected error occurred. Please try again.";
    if (typeof error === "string") return error;

    const code = error.code || "";
    const msg = error.message || "";

    switch (code) {
      case "auth/email-already-in-use":
        return "This email address is already registered with a LuxeAura account. Please sign in or use another email.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/weak-password":
        return "Password is too weak. Please use at least 6 characters including letters and numbers.";
      case "auth/user-not-found":
        return "No account exists with this email address. Please check your spelling or create an account.";
      case "auth/wrong-password":
        return "The password entered is incorrect. Please verify your credentials and try again.";
      case "auth/invalid-credential":
        return "Invalid login credentials. Please verify your email and password.";
      case "auth/too-many-requests":
        return "Account access has been temporarily suspended due to repeated failed login attempts. Please try again in a few moments.";
      case "auth/network-request-failed":
        return "Network connectivity issue. Please verify your connection and try again.";
      case "auth/user-disabled":
        return "This account has been disabled. Please contact the LuxeAura Maison concierge.";
      case "auth/operation-not-allowed":
        return "Email/Password authentication is currently disabled in the Firebase Console. Please enable Email/Password provider in the Firebase Console.";
      default:
        return msg || "Authentication could not be completed. Please check your details.";
    }
  }
};

// Initialize on DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  AuthService.init();
});

window.AuthService = AuthService;
