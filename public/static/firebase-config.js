// Firebase Configuration
// Replace these values with your actual Firebase project credentials
// Get them from: https://console.firebase.google.com/project/_/settings/general

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase (loaded from CDN in HTML)
let app, auth, db;

function initializeFirebase() {
  if (typeof firebase === 'undefined') {
    console.error('Firebase SDK not loaded');
    return false;
  }
  
  try {
    app = firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
    
    // Setup auth state listener
    auth.onAuthStateChanged((user) => {
      if (user) {
        console.log('User signed in:', user.email);
        handleAuthStateChange(user);
      } else {
        console.log('User signed out');
        handleAuthStateChange(null);
      }
    });
    
    return true;
  } catch (error) {
    console.error('Firebase initialization error:', error);
    return false;
  }
}

// Auth state change handler
function handleAuthStateChange(user) {
  const authRequired = document.querySelectorAll('[data-auth-required]');
  const authHidden = document.querySelectorAll('[data-auth-hidden]');
  
  authRequired.forEach(el => {
    el.style.display = user ? 'block' : 'none';
  });
  
  authHidden.forEach(el => {
    el.style.display = user ? 'none' : 'block';
  });
  
  // Update user info displays
  const userDisplays = document.querySelectorAll('[data-user-email]');
  userDisplays.forEach(el => {
    if (user) {
      el.textContent = user.email;
    }
  });
  
  // Trigger custom event
  window.dispatchEvent(new CustomEvent('authStateChanged', { detail: { user } }));
}

// Sign up with email and password
async function signUpWithEmail(email, password) {
  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    
    // Create user document in Firestore
    await db.collection('users').doc(userCredential.user.uid).set({
      email: email,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      plan: 'free',
      apiKeys: {},
      settings: {
        defaultLLM: 'gemini',
        notifications: true
      }
    });
    
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Sign in with email and password
async function signInWithEmail(email, password) {
  try {
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Sign in with Google
async function signInWithGoogle() {
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    const result = await auth.signInWithPopup(provider);
    
    // Check if user document exists, create if not
    const userDoc = await db.collection('users').doc(result.user.uid).get();
    if (!userDoc.exists) {
      await db.collection('users').doc(result.user.uid).set({
        email: result.user.email,
        displayName: result.user.displayName,
        photoURL: result.user.photoURL,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        plan: 'free',
        apiKeys: {},
        settings: {
          defaultLLM: 'gemini',
          notifications: true
        }
      });
    }
    
    return { success: true, user: result.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Sign out
async function signOut() {
  try {
    await auth.signOut();
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Get current user
function getCurrentUser() {
  return auth.currentUser;
}

// Save API key (encrypted in Firestore)
async function saveApiKey(provider, apiKey) {
  const user = getCurrentUser();
  if (!user) {
    return { success: false, error: 'User not authenticated' };
  }
  
  try {
    // In production, encrypt the API key on the backend
    // For now, we'll store it with basic obfuscation
    const obfuscated = btoa(apiKey);
    
    await db.collection('users').doc(user.uid).update({
      [\`apiKeys.\${provider}\`]: {
        key: obfuscated,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }
    });
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Get API key
async function getApiKey(provider) {
  const user = getCurrentUser();
  if (!user) {
    return { success: false, error: 'User not authenticated' };
  }
  
  try {
    const userDoc = await db.collection('users').doc(user.uid).get();
    const userData = userDoc.data();
    
    if (userData.apiKeys && userData.apiKeys[provider]) {
      const obfuscated = userData.apiKeys[provider].key;
      const apiKey = atob(obfuscated);
      return { success: true, apiKey };
    }
    
    return { success: false, error: 'API key not found' };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Get all API keys
async function getAllApiKeys() {
  const user = getCurrentUser();
  if (!user) {
    return { success: false, error: 'User not authenticated' };
  }
  
  try {
    const userDoc = await db.collection('users').doc(user.uid).get();
    const userData = userDoc.data();
    
    const keys = {};
    if (userData.apiKeys) {
      for (const [provider, data] of Object.entries(userData.apiKeys)) {
        keys[provider] = {
          exists: true,
          updatedAt: data.updatedAt?.toDate()
        };
      }
    }
    
    return { success: true, keys };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Delete API key
async function deleteApiKey(provider) {
  const user = getCurrentUser();
  if (!user) {
    return { success: false, error: 'User not authenticated' };
  }
  
  try {
    await db.collection('users').doc(user.uid).update({
      [\`apiKeys.\${provider}\`]: firebase.firestore.FieldValue.delete()
    });
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Get user data
async function getUserData() {
  const user = getCurrentUser();
  if (!user) {
    return { success: false, error: 'User not authenticated' };
  }
  
  try {
    const userDoc = await db.collection('users').doc(user.uid).get();
    return { success: true, data: userDoc.data() };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Update user settings
async function updateUserSettings(settings) {
  const user = getCurrentUser();
  if (!user) {
    return { success: false, error: 'User not authenticated' };
  }
  
  try {
    await db.collection('users').doc(user.uid).update({
      settings: settings,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
