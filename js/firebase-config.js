/**
 * LuxeAura - Live Firebase Backend Configuration
 * Project ID: luxeaura-3b16b
 */

const firebaseConfig = {
  apiKey: "AIzaSyAn4ZFZ2JIXWnlMpesvRSfHtOMEv-czt6s",
  authDomain: "luxeaura-3b16b.firebaseapp.com",
  projectId: "luxeaura-3b16b",
  storageBucket: "luxeaura-3b16b.firebasestorage.app",
  messagingSenderId: "14844382175",
  appId: "1:14844382175:web:1cc3439c59de672e36d26a",
  measurementId: "G-1TJLVSW5FV"
};

// Initialize Firebase SDK
let app = null;
let auth = null;
let db = null;

try {
  if (typeof firebase !== "undefined") {
    if (!firebase.apps.length) {
      app = firebase.initializeApp(firebaseConfig);
    } else {
      app = firebase.app();
    }
    auth = firebase.auth();
    db = firebase.firestore();
  }
} catch (e) {
  console.warn("Firebase initialization notice:", e);
}

window.firebaseConfig = firebaseConfig;
window.firebaseApp = app;
window.firebaseAuth = auth;
window.firestoreDb = db;
