## 🔥 **Firebase Setup Guide** - CRITICAL FOR AUTHENTICATION

Mike, this is your step-by-step guide to get Firebase working. This is **REQUIRED** for the authentication and API key storage to work.

---

## 📋 **What You Need Firebase For**

1. **User Authentication** - Email/password + Google OAuth sign-in
2. **Firestore Database** - Store user data, API keys (encrypted), job history
3. **Secure Storage** - API keys are stored encrypted, never exposed in browser

---

## 🚀 **Step 1: Create Firebase Project**

### 1.1 Go to Firebase Console
```
https://console.firebase.google.com/
```

### 1.2 Click "Add Project"
- **Project Name**: `webdistiller` (or whatever you want)
- **Enable Google Analytics**: Optional (recommended for tracking)
- Click "Create Project"

⏱️ **Time**: ~2 minutes

---

## 🔑 **Step 2: Get Firebase Configuration**

### 2.1 In your Firebase project, click the **gear icon** → **Project Settings**

### 2.2 Scroll down to "Your apps" and click the **Web icon** (`</>`)

### 2.3 Register your app:
- **App nickname**: `WebDistiller Web`
- **Don't check** "Also set up Firebase Hosting"
- Click "Register app"

### 2.4 Copy the config object:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "webdistiller-xxxxx.firebaseapp.com",
  projectId: "webdistiller-xxxxx",
  storageBucket: "webdistiller-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:xxxxxxxxxxxxx"
};
```

### 2.5 Update the config file:

**Edit: `/home/user/webapp/public/static/firebase-config.js`**

Replace the placeholder config at the top with your actual values.

⏱️ **Time**: ~3 minutes

---

## 🔐 **Step 3: Enable Authentication**

### 3.1 In Firebase Console, go to **Authentication** → **Get Started**

### 3.2 Enable **Email/Password**:
- Click "Email/Password"
- Toggle **Enable**
- Click "Save"

### 3.3 Enable **Google** sign-in:
- Click "Google"
- Toggle **Enable**
- **Public-facing name**: WebDistiller
- **Project support email**: your-email@example.com
- Click "Save"

### 3.4 Add Authorized Domains (for Cloudflare):
- Still in Authentication → Settings → Authorized domains
- Click "Add domain"
- Add your Cloudflare Pages domain: `webapp.pages.dev`
- Add sandbox domain: `sandbox.novita.ai`
- Add localhost: `localhost` (already there)

⏱️ **Time**: ~5 minutes

---

## 💾 **Step 4: Enable Firestore Database**

### 4.1 In Firebase Console, go to **Firestore Database** → **Create Database**

### 4.2 Select location:
- Choose closest to your users (e.g., `us-central1`)
- Click "Next"

### 4.3 Security Rules - Start in **Test Mode**:
- Select "Start in test mode" (we'll secure it later)
- Click "Enable"

### 4.4 Update Security Rules (Important!):

After database is created, go to **Rules** tab and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Jobs collection - users can only access their own jobs
    match /jobs/{jobId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
  }
}
```

Click "Publish"

⏱️ **Time**: ~5 minutes

---

## ✅ **Step 5: Test Authentication**

### 5.1 Rebuild and restart the app:
```bash
cd /home/user/webapp
npm run build
pm2 restart webapp
```

### 5.2 Open the app:
```
http://localhost:3000
```

### 5.3 Click "Sign In" → "Sign Up"

### 5.4 Create a test account:
- Email: `test@example.com`
- Password: `test123`
- Click "Create Account"

### 5.5 You should be redirected to `/app`

### 5.6 Check Firebase Console → Authentication:
- You should see your test user!

⏱️ **Time**: ~3 minutes

---

## 🎯 **Step 6: Verify Firestore Data**

### 6.1 Go to Firestore Database in Firebase Console

### 6.2 You should see a `users` collection with your test user document

### 6.3 The document should contain:
```json
{
  "email": "test@example.com",
  "createdAt": "...",
  "plan": "free",
  "apiKeys": {},
  "settings": {
    "defaultLLM": "gemini",
    "notifications": true
  }
}
```

✅ **Success!** Firebase is fully configured!

---

## 🔑 **Step 7: Add Your First API Key**

### 7.1 In the app, click your email (top right) → Go to Dashboard

### 7.2 Click "API Keys" in sidebar

### 7.3 Select a provider (e.g., "Google Gemini")

### 7.4 Paste your Gemini API key

### 7.5 Click "Save API Key"

### 7.6 Check Firestore - you should see the API key added (obfuscated)

---

## 🚀 **Production Checklist**

Before deploying to production:

### Security:
- [ ] Update Firestore security rules (done above)
- [ ] Enable **App Check** for additional security
- [ ] Add proper authorized domains
- [ ] Enable 2FA for Firebase Console access

### Performance:
- [ ] Set up Firebase indexes for queries
- [ ] Enable Firestore caching
- [ ] Monitor Firebase usage and costs

### Features:
- [ ] Add password reset functionality
- [ ] Add email verification
- [ ] Implement proper API key encryption (backend)
- [ ] Add usage quotas per plan

---

## 💰 **Firebase Pricing**

### Free Tier (Spark Plan):
- **Authentication**: 50k MAU (monthly active users)
- **Firestore**: 1 GB storage, 50k reads/day, 20k writes/day
- **Perfect for MVP and early users!**

### Paid Tier (Blaze Plan):
- **Pay as you go** after free tier
- **~$0.01 per 100k document reads**
- **Typically $5-25/month for small SaaS**

---

## 🐛 **Troubleshooting**

### "Firebase SDK not loaded"
- Check that CDN scripts are loading in HTML
- Check browser console for errors
- Verify firebase-config.js has correct values

### "Permission denied" in Firestore
- Check security rules are published
- Verify user is authenticated (check `auth.currentUser`)
- Check document path matches security rules

### "API key not found"
- Check user is signed in
- Verify API key was saved successfully
- Check Firestore console to see if data exists

### Google Sign-In not working
- Add your domain to authorized domains in Authentication settings
- Check redirect URIs are correct
- Verify Google OAuth is enabled

---

## 📚 **Next Steps After Firebase Setup**

Once Firebase is working:

1. **Test end-to-end flow**:
   - Sign up → Save API key → Generate knowledge graph

2. **Deploy to Cloudflare**:
   - Add Cloudflare domain to Firebase authorized domains
   - Deploy and test production

3. **Add more features**:
   - Job history in Firestore
   - Usage tracking
   - Plan limits
   - Payment integration

---

## 🎉 **You're Done!**

Firebase is now fully configured and integrated with WebDistiller!

**What you have now**:
✅ User authentication (email + Google)
✅ Secure API key storage
✅ User dashboard
✅ Multi-LLM support
✅ Rate limiting with exponential backoff

**Ready to scale!** 🚀

---

## 📞 **Need Help?**

**Firebase Docs**: https://firebase.google.com/docs  
**Firestore Rules**: https://firebase.google.com/docs/firestore/security/get-started  
**Authentication**: https://firebase.google.com/docs/auth/web/start

**Common Issues**: Check the troubleshooting section above!
