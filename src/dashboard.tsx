import { Hono } from 'hono'

const dashboardApp = new Hono()

dashboardApp.get('/dashboard', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Dashboard - WebDistiller</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gray-900 text-white min-h-screen">
      <!-- Top Navigation -->
      <nav class="bg-gray-800 border-b border-gray-700">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <span class="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                🧠 WebDistiller
              </span>
            </div>
            <div class="flex items-center gap-4">
              <span class="text-sm text-gray-400" data-user-email></span>
              <button onclick="handleSignOut()" class="text-sm text-gray-400 hover:text-white transition">
                <i class="fas fa-sign-out-alt mr-2"></i>Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div class="flex h-[calc(100vh-4rem)]">
        <!-- Sidebar -->
        <div class="w-64 bg-gray-800 border-r border-gray-700">
          <div class="p-4">
            <nav class="space-y-2">
              <a href="/app" class="block px-4 py-2 rounded-lg bg-gray-700 text-white">
                <i class="fas fa-home mr-3"></i>Dashboard
              </a>
              <a href="/dashboard?tab=api-keys" class="block px-4 py-2 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition" onclick="showTab('api-keys'); return false;">
                <i class="fas fa-key mr-3"></i>API Keys
              </a>
              <a href="/dashboard?tab=jobs" class="block px-4 py-2 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition" onclick="showTab('jobs'); return false;">
                <i class="fas fa-tasks mr-3"></i>Jobs
              </a>
              <a href="/dashboard?tab=settings" class="block px-4 py-2 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition" onclick="showTab('settings'); return false;">
                <i class="fas fa-cog mr-3"></i>Settings
              </a>
            </nav>
          </div>
        </div>

        <!-- Main Content -->
        <div class="flex-1 overflow-y-auto p-8">
          <!-- Overview Tab -->
          <div id="overview-tab" class="tab-content">
            <h1 class="text-3xl font-bold mb-8">Dashboard</h1>
            
            <!-- Stats Cards -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div class="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-gray-400">Total Jobs</span>
                  <i class="fas fa-tasks text-purple-400"></i>
                </div>
                <div class="text-3xl font-bold">12</div>
                <div class="text-sm text-green-400 mt-2">+3 this week</div>
              </div>
              
              <div class="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-gray-400">Pages Processed</span>
                  <i class="fas fa-file-alt text-blue-400"></i>
                </div>
                <div class="text-3xl font-bold">342</div>
                <div class="text-sm text-green-400 mt-2">+89 this week</div>
              </div>
              
              <div class="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-gray-400">API Calls</span>
                  <i class="fas fa-chart-line text-pink-400"></i>
                </div>
                <div class="text-3xl font-bold">1.2k</div>
                <div class="text-sm text-gray-400 mt-2">This month</div>
              </div>
              
              <div class="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-gray-400">Success Rate</span>
                  <i class="fas fa-check-circle text-green-400"></i>
                </div>
                <div class="text-3xl font-bold">98.5%</div>
                <div class="text-sm text-green-400 mt-2">Excellent</div>
              </div>
            </div>

            <!-- Quick Actions -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="bg-gradient-to-br from-purple-900/50 to-transparent p-6 rounded-xl border border-purple-500/20">
                <h3 class="text-xl font-bold mb-3">🚀 Create New Job</h3>
                <p class="text-gray-400 mb-4">Generate a new knowledge graph from documentation</p>
                <a href="/app" class="inline-block px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition">
                  Get Started
                </a>
              </div>
              
              <div class="bg-gradient-to-br from-pink-900/50 to-transparent p-6 rounded-xl border border-pink-500/20">
                <h3 class="text-xl font-bold mb-3">🔑 Manage API Keys</h3>
                <p class="text-gray-400 mb-4">Add or update your LLM provider API keys</p>
                <button onclick="showTab('api-keys')" class="inline-block px-6 py-2 bg-pink-600 hover:bg-pink-700 rounded-lg transition">
                  Manage Keys
                </button>
              </div>
            </div>
          </div>

          <!-- API Keys Tab -->
          <div id="api-keys-tab" class="tab-content hidden">
            <h1 class="text-3xl font-bold mb-8">API Key Management</h1>
            
            <div class="bg-gray-800 p-6 rounded-xl border border-gray-700 mb-6">
              <p class="text-gray-400 mb-4">
                <i class="fas fa-info-circle text-blue-400 mr-2"></i>
                Store your API keys securely. They are encrypted and never exposed in your browser.
              </p>
            </div>

            <!-- Add/Edit API Key Form -->
            <div class="bg-gray-800 p-6 rounded-xl border border-gray-700 mb-6">
              <h2 class="text-xl font-bold mb-4">Add/Update API Key</h2>
              <form id="apiKeyForm" class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-2">Provider</label>
                  <select id="provider" class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <option value="gemini">Google Gemini</option>
                    <option value="openai">OpenAI (GPT-4, GPT-3.5)</option>
                    <option value="anthropic">Anthropic (Claude)</option>
                    <option value="openrouter">OpenRouter (200+ models)</option>
                    <option value="cohere">Cohere</option>
                    <option value="huggingface">Hugging Face</option>
                  </select>
                </div>
                
                <div>
                  <label class="block text-sm font-medium mb-2">API Key</label>
                  <input
                    type="password"
                    id="apiKey"
                    class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Enter your API key"
                  />
                </div>
                
                <div id="apiKeyMessage" class="hidden"></div>
                
                <button type="submit" class="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition">
                  <i class="fas fa-save mr-2"></i>Save API Key
                </button>
              </form>
            </div>

            <!-- Saved API Keys -->
            <div class="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h2 class="text-xl font-bold mb-4">Saved API Keys</h2>
              <div id="savedKeys" class="space-y-3">
                <p class="text-gray-400 text-sm">Loading...</p>
              </div>
            </div>
          </div>

          <!-- Jobs Tab -->
          <div id="jobs-tab" class="tab-content hidden">
            <h1 class="text-3xl font-bold mb-8">Job History</h1>
            
            <div class="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <table class="w-full">
                <thead class="bg-gray-700">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Job ID</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">URL</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Status</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Pages</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Created</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-700">
                  <tr>
                    <td class="px-6 py-4 text-sm" colspan="6">
                      <p class="text-gray-400">No jobs yet. <a href="/app" class="text-purple-400 hover:text-purple-300">Create your first job</a></p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Settings Tab -->
          <div id="settings-tab" class="tab-content hidden">
            <h1 class="text-3xl font-bold mb-8">Settings</h1>
            
            <div class="bg-gray-800 p-6 rounded-xl border border-gray-700 mb-6">
              <h2 class="text-xl font-bold mb-4">Default LLM Provider</h2>
              <select class="w-full max-w-md px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option value="gemini">Google Gemini</option>
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic</option>
                <option value="openrouter">OpenRouter</option>
              </select>
            </div>

            <div class="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h2 class="text-xl font-bold mb-4">Account</h2>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-2">Email</label>
                  <input type="email" readonly class="w-full max-w-md px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg" data-user-email />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Plan</label>
                  <div class="flex items-center gap-4">
                    <span class="px-4 py-2 bg-purple-600 rounded-lg font-bold">Free Plan</span>
                    <a href="/#pricing" class="text-purple-400 hover:text-purple-300">Upgrade to Pro</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"></script>
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js"></script>
      <script src="/static/firebase-config.js"></script>
      <script>
        initializeFirebase();

        // Check auth on page load
        auth.onAuthStateChanged((user) => {
          if (!user) {
            window.location.href = '/login';
          } else {
            loadSavedKeys();
          }
        });

        function showTab(tabName) {
          document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.add('hidden');
          });
          document.getElementById(tabName + '-tab').classList.remove('hidden');
        }

        async function handleSignOut() {
          await signOut();
          window.location.href = '/';
        }

        // API Key Management
        document.getElementById('apiKeyForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          
          const provider = document.getElementById('provider').value;
          const apiKey = document.getElementById('apiKey').value;
          const message = document.getElementById('apiKeyMessage');
          
          if (!apiKey) {
            message.className = 'p-3 bg-red-500/20 border border-red-500 rounded-lg text-sm';
            message.textContent = 'Please enter an API key';
            message.classList.remove('hidden');
            return;
          }
          
          const result = await saveApiKey(provider, apiKey);
          
          if (result.success) {
            message.className = 'p-3 bg-green-500/20 border border-green-500 rounded-lg text-sm';
            message.textContent = 'API key saved successfully!';
            message.classList.remove('hidden');
            document.getElementById('apiKey').value = '';
            loadSavedKeys();
          } else {
            message.className = 'p-3 bg-red-500/20 border border-red-500 rounded-lg text-sm';
            message.textContent = result.error;
            message.classList.remove('hidden');
          }
        });

        async function loadSavedKeys() {
          const result = await getAllApiKeys();
          const container = document.getElementById('savedKeys');
          
          if (result.success && Object.keys(result.keys).length > 0) {
            container.innerHTML = Object.entries(result.keys).map(([provider, data]) => \`
              <div class="flex items-center justify-between p-4 bg-gray-900 rounded-lg border border-gray-700">
                <div class="flex items-center gap-3">
                  <i class="fas fa-key text-purple-400"></i>
                  <div>
                    <div class="font-semibold capitalize">\${provider}</div>
                    <div class="text-sm text-gray-400">Updated: \${data.updatedAt ? new Date(data.updatedAt).toLocaleDateString() : 'N/A'}</div>
                  </div>
                </div>
                <div class="flex gap-2">
                  <button onclick="deleteKey('\${provider}')" class="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm transition">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            \`).join('');
          } else {
            container.innerHTML = '<p class="text-gray-400 text-sm">No API keys saved yet</p>';
          }
        }

        async function deleteKey(provider) {
          if (!confirm(\`Delete API key for \${provider}?\`)) return;
          
          const result = await deleteApiKey(provider);
          if (result.success) {
            loadSavedKeys();
          } else {
            alert(result.error);
          }
        }

        // Load tab from URL
        const urlParams = new URLSearchParams(window.location.search);
        const tab = urlParams.get('tab');
        if (tab) {
          showTab(tab);
        }
      </script>
    </body>
    </html>
  `)
})

export { dashboardApp }
