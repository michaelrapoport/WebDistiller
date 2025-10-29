import { Hono } from 'hono'

const authApp = new Hono()

// Login page
authApp.get('/login', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Sign In - WebDistiller</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gray-900 text-white min-h-screen flex items-center justify-center p-4">
      <div class="max-w-md w-full">
        <div class="text-center mb-8">
          <h1 class="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-2">
            🧠 WebDistiller
          </h1>
          <p class="text-gray-400">Sign in to your account</p>
        </div>
        
        <div class="bg-gray-800 p-8 rounded-2xl border border-gray-700">
          <form id="loginForm" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                id="email"
                required
                class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="you@example.com"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                id="password"
                required
                class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="••••••••"
              />
            </div>
            
            <div id="errorMessage" class="hidden p-3 bg-red-500/20 border border-red-500 rounded-lg text-sm"></div>
            
            <button
              type="submit"
              class="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-bold transition"
            >
              Sign In
            </button>
          </form>
          
          <div class="mt-6">
            <div class="relative">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-gray-700"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="px-2 bg-gray-800 text-gray-400">Or continue with</span>
              </div>
            </div>
            
            <button
              id="googleSignIn"
              class="mt-4 w-full py-3 bg-white text-gray-900 rounded-lg font-bold hover:bg-gray-100 transition flex items-center justify-center"
            >
              <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign in with Google
            </button>
          </div>
          
          <div class="mt-6 text-center text-sm text-gray-400">
            Don't have an account?
            <a href="/signup" class="text-purple-400 hover:text-purple-300 font-semibold">Sign up</a>
          </div>
        </div>
        
        <div class="mt-6 text-center">
          <a href="/" class="text-gray-400 hover:text-purple-400 text-sm">
            <i class="fas fa-arrow-left mr-2"></i>Back to home
          </a>
        </div>
      </div>
      
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"></script>
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js"></script>
      <script src="/static/firebase-config.js"></script>
      <script>
        initializeFirebase();
        
        document.getElementById('loginForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          
          const email = document.getElementById('email').value;
          const password = document.getElementById('password').value;
          const errorMsg = document.getElementById('errorMessage');
          
          const result = await signInWithEmail(email, password);
          
          if (result.success) {
            window.location.href = '/app';
          } else {
            errorMsg.textContent = result.error;
            errorMsg.classList.remove('hidden');
          }
        });
        
        document.getElementById('googleSignIn').addEventListener('click', async () => {
          const errorMsg = document.getElementById('errorMessage');
          const result = await signInWithGoogle();
          
          if (result.success) {
            window.location.href = '/app';
          } else {
            errorMsg.textContent = result.error;
            errorMsg.classList.remove('hidden');
          }
        });
      </script>
    </body>
    </html>
  `)
})

// Signup page
authApp.get('/signup', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Sign Up - WebDistiller</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gray-900 text-white min-h-screen flex items-center justify-center p-4">
      <div class="max-w-md w-full">
        <div class="text-center mb-8">
          <h1 class="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-2">
            🧠 WebDistiller
          </h1>
          <p class="text-gray-400">Create your free account</p>
        </div>
        
        <div class="bg-gray-800 p-8 rounded-2xl border border-gray-700">
          <form id="signupForm" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                id="email"
                required
                class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="you@example.com"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                id="password"
                required
                minlength="6"
                class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="••••••••"
              />
              <p class="text-xs text-gray-400 mt-1">At least 6 characters</p>
            </div>
            
            <div id="errorMessage" class="hidden p-3 bg-red-500/20 border border-red-500 rounded-lg text-sm"></div>
            
            <button
              type="submit"
              class="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-bold transition"
            >
              Create Account
            </button>
          </form>
          
          <div class="mt-6">
            <div class="relative">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-gray-700"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="px-2 bg-gray-800 text-gray-400">Or continue with</span>
              </div>
            </div>
            
            <button
              id="googleSignIn"
              class="mt-4 w-full py-3 bg-white text-gray-900 rounded-lg font-bold hover:bg-gray-100 transition flex items-center justify-center"
            >
              <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign up with Google
            </button>
          </div>
          
          <div class="mt-6 text-center text-sm text-gray-400">
            Already have an account?
            <a href="/login" class="text-purple-400 hover:text-purple-300 font-semibold">Sign in</a>
          </div>
          
          <p class="mt-6 text-xs text-gray-500 text-center">
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
        
        <div class="mt-6 text-center">
          <a href="/" class="text-gray-400 hover:text-purple-400 text-sm">
            <i class="fas fa-arrow-left mr-2"></i>Back to home
          </a>
        </div>
      </div>
      
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"></script>
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js"></script>
      <script src="/static/firebase-config.js"></script>
      <script>
        initializeFirebase();
        
        document.getElementById('signupForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          
          const email = document.getElementById('email').value;
          const password = document.getElementById('password').value;
          const errorMsg = document.getElementById('errorMessage');
          
          const result = await signUpWithEmail(email, password);
          
          if (result.success) {
            window.location.href = '/app';
          } else {
            errorMsg.textContent = result.error;
            errorMsg.classList.remove('hidden');
          }
        });
        
        document.getElementById('googleSignIn').addEventListener('click', async () => {
          const errorMsg = document.getElementById('errorMessage');
          const result = await signInWithGoogle();
          
          if (result.success) {
            window.location.href = '/app';
          } else {
            errorMsg.textContent = result.error;
            errorMsg.classList.remove('hidden');
          }
        });
      </script>
    </body>
    </html>
  `)
})

export { authApp }
