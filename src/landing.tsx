import { Hono } from 'hono'

const landingApp = new Hono()

landingApp.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>WebDistiller - Transform Docs into LLM-Ready Knowledge Graphs</title>
      <meta name="description" content="AI-powered documentation consolidation. Turn scattered docs into structured knowledge graphs perfect for RAG systems, chatbots, and AI assistants.">
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
      <style>
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .gradient-bg {
          background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #4facfe);
          background-size: 400% 400%;
          animation: gradient 15s ease infinite;
        }
        
        .feature-card {
          transition: all 0.3s ease;
        }
        
        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }
        
        .glow {
          box-shadow: 0 0 20px rgba(102, 126, 234, 0.5);
        }
        
        .pricing-card {
          transition: all 0.3s ease;
        }
        
        .pricing-card:hover {
          transform: scale(1.05);
        }
      </style>
    </head>
    <body class="bg-gray-900 text-white">
      <!-- Navigation -->
      <nav class="fixed w-full z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <span class="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                🧠 WebDistiller
              </span>
            </div>
            <div class="hidden md:flex items-center space-x-8">
              <a href="#features" class="hover:text-purple-400 transition">Features</a>
              <a href="#how-it-works" class="hover:text-purple-400 transition">How It Works</a>
              <a href="#pricing" class="hover:text-purple-400 transition">Pricing</a>
              <a href="/login" class="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition">
                Sign In
              </a>
            </div>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <section class="gradient-bg pt-32 pb-20 px-4">
        <div class="max-w-6xl mx-auto text-center">
          <div class="mb-6">
            <span class="px-4 py-2 bg-white/10 backdrop-blur-lg rounded-full text-sm font-semibold">
              🚀 Powered by AI • Used by 1,000+ developers
            </span>
          </div>
          
          <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Transform Documentation<br/>
            Into <span class="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">LLM-Ready</span> Knowledge
          </h1>
          
          <p class="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Automatically convert scattered docs, wikis, and help centers into structured markdown knowledge graphs. 
            Perfect for RAG systems, AI chatbots, and LLM training.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/app" class="px-8 py-4 bg-white text-purple-900 rounded-lg font-bold text-lg hover:bg-gray-100 transition glow">
              Start Free Trial
            </a>
            <a href="#demo" class="px-8 py-4 bg-white/10 backdrop-blur-lg rounded-lg font-bold text-lg hover:bg-white/20 transition">
              <i class="fas fa-play mr-2"></i> Watch Demo
            </a>
          </div>
          
          <div class="mt-12 flex justify-center items-center gap-8 text-sm text-gray-300">
            <div><i class="fas fa-check text-green-400 mr-2"></i> No credit card required</div>
            <div><i class="fas fa-check text-green-400 mr-2"></i> 14-day free trial</div>
            <div><i class="fas fa-check text-green-400 mr-2"></i> Cancel anytime</div>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="py-16 bg-gray-800">
        <div class="max-w-6xl mx-auto px-4">
          <div class="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div class="text-4xl font-bold text-purple-400 mb-2">1M+</div>
              <div class="text-gray-400">Pages Processed</div>
            </div>
            <div>
              <div class="text-4xl font-bold text-pink-400 mb-2">10K+</div>
              <div class="text-gray-400">Knowledge Graphs</div>
            </div>
            <div>
              <div class="text-4xl font-bold text-blue-400 mb-2">99.9%</div>
              <div class="text-gray-400">Uptime</div>
            </div>
            <div>
              <div class="text-4xl font-bold text-green-400 mb-2">5 Min</div>
              <div class="text-gray-400">Avg Generation Time</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section id="features" class="py-20 bg-gray-900">
        <div class="max-w-6xl mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need
            </h2>
            <p class="text-xl text-gray-400">
              Built for developers, product managers, and AI teams
            </p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8">
            <!-- Feature 1 -->
            <div class="feature-card bg-gradient-to-br from-purple-900/50 to-transparent p-8 rounded-2xl border border-purple-500/20">
              <div class="text-4xl mb-4">🤖</div>
              <h3 class="text-2xl font-bold mb-3">AI-Powered Discovery</h3>
              <p class="text-gray-400">
                Automatically discovers and categorizes documentation pages using Gemini, GPT-4, or Claude. 
                Intelligent prioritization based on content importance.
              </p>
            </div>
            
            <!-- Feature 2 -->
            <div class="feature-card bg-gradient-to-br from-pink-900/50 to-transparent p-8 rounded-2xl border border-pink-500/20">
              <div class="text-4xl mb-4">🔄</div>
              <h3 class="text-2xl font-bold mb-3">Scheduled Syncing</h3>
              <p class="text-gray-400">
                Auto-update your knowledge graphs daily, weekly, or monthly. 
                Never serve stale docs to your AI systems again.
              </p>
            </div>
            
            <!-- Feature 3 -->
            <div class="feature-card bg-gradient-to-br from-blue-900/50 to-transparent p-8 rounded-2xl border border-blue-500/20">
              <div class="text-4xl mb-4">⚡</div>
              <h3 class="text-2xl font-bold mb-3">Multi-LLM Support</h3>
              <p class="text-gray-400">
                Use any LLM provider: OpenAI, Anthropic, Google Gemini, or 200+ models via OpenRouter. 
                One interface for everything.
              </p>
            </div>
            
            <!-- Feature 4 -->
            <div class="feature-card bg-gradient-to-br from-green-900/50 to-transparent p-8 rounded-2xl border border-green-500/20">
              <div class="text-4xl mb-4">📊</div>
              <h3 class="text-2xl font-bold mb-3">Job Monitoring</h3>
              <p class="text-gray-400">
                Real-time dashboard showing all active jobs, progress, errors, and completion stats. 
                Full visibility into your pipeline.
              </p>
            </div>
            
            <!-- Feature 5 -->
            <div class="feature-card bg-gradient-to-br from-yellow-900/50 to-transparent p-8 rounded-2xl border border-yellow-500/20">
              <div class="text-4xl mb-4">🎯</div>
              <h3 class="text-2xl font-bold mb-3">Vector Embeddings</h3>
              <p class="text-gray-400">
                Automatically generate embeddings for semantic search. 
                Ready for Pinecone, Weaviate, or any vector database.
              </p>
            </div>
            
            <!-- Feature 6 -->
            <div class="feature-card bg-gradient-to-br from-red-900/50 to-transparent p-8 rounded-2xl border border-red-500/20">
              <div class="text-4xl mb-4">🔐</div>
              <h3 class="text-2xl font-bold mb-3">Secure Key Storage</h3>
              <p class="text-gray-400">
                Encrypted API key management. Store all your LLM keys in one place. 
                Firebase-backed security.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section id="how-it-works" class="py-20 bg-gray-800">
        <div class="max-w-6xl mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold mb-4">
              How It Works
            </h2>
            <p class="text-xl text-gray-400">
              From documentation URL to LLM-ready knowledge in minutes
            </p>
          </div>
          
          <div class="grid md:grid-cols-4 gap-8">
            <div class="text-center">
              <div class="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 class="text-xl font-bold mb-2">Enter URL</h3>
              <p class="text-gray-400">Paste any documentation site URL</p>
            </div>
            
            <div class="text-center">
              <div class="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 class="text-xl font-bold mb-2">AI Analysis</h3>
              <p class="text-gray-400">AI discovers and categorizes all pages</p>
            </div>
            
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 class="text-xl font-bold mb-2">Extract Knowledge</h3>
              <p class="text-gray-400">Process pages asynchronously</p>
            </div>
            
            <div class="text-center">
              <div class="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 class="text-xl font-bold mb-2">Get Results</h3>
              <p class="text-gray-400">Download markdown + embeddings</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Pricing Section -->
      <section id="pricing" class="py-20 bg-gray-900">
        <div class="max-w-6xl mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p class="text-xl text-gray-400">
              Start free, scale as you grow
            </p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8">
            <!-- Free Plan -->
            <div class="pricing-card bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <h3 class="text-2xl font-bold mb-2">Starter</h3>
              <div class="text-4xl font-bold mb-4">$0<span class="text-lg text-gray-400">/month</span></div>
              <p class="text-gray-400 mb-6">Perfect for trying it out</p>
              <ul class="space-y-3 mb-8">
                <li><i class="fas fa-check text-green-400 mr-2"></i> 10 knowledge graphs/month</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> 100 pages/month</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> 1 LLM provider</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> Basic support</li>
                <li><i class="fas fa-times text-gray-600 mr-2"></i> Scheduled syncing</li>
                <li><i class="fas fa-times text-gray-600 mr-2"></i> Vector embeddings</li>
              </ul>
              <a href="/signup" class="block w-full py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-center font-bold transition">
                Start Free
              </a>
            </div>
            
            <!-- Pro Plan -->
            <div class="pricing-card bg-gradient-to-br from-purple-900 to-pink-900 p-8 rounded-2xl border-2 border-purple-500 relative">
              <div class="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-1 rounded-full text-sm font-bold">
                MOST POPULAR
              </div>
              <h3 class="text-2xl font-bold mb-2">Professional</h3>
              <div class="text-4xl font-bold mb-4">$49<span class="text-lg text-gray-300">/month</span></div>
              <p class="text-gray-300 mb-6">For serious projects</p>
              <ul class="space-y-3 mb-8">
                <li><i class="fas fa-check text-green-400 mr-2"></i> 100 knowledge graphs/month</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> 2,000 pages/month</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> All LLM providers</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> Priority support</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> Scheduled syncing</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> Vector embeddings</li>
              </ul>
              <a href="/signup?plan=pro" class="block w-full py-3 bg-white text-purple-900 rounded-lg text-center font-bold hover:bg-gray-100 transition">
                Start 14-Day Trial
              </a>
            </div>
            
            <!-- Enterprise Plan -->
            <div class="pricing-card bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <h3 class="text-2xl font-bold mb-2">Enterprise</h3>
              <div class="text-4xl font-bold mb-4">Custom</div>
              <p class="text-gray-400 mb-6">For large teams</p>
              <ul class="space-y-3 mb-8">
                <li><i class="fas fa-check text-green-400 mr-2"></i> Unlimited everything</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> Custom integrations</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> Dedicated support</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> SLA guarantees</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> On-premise option</li>
                <li><i class="fas fa-check text-green-400 mr-2"></i> Custom AI models</li>
              </ul>
              <a href="/contact" class="block w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg text-center font-bold transition">
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-20 bg-gradient-to-r from-purple-900 to-pink-900">
        <div class="max-w-4xl mx-auto text-center px-4">
          <h2 class="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Documentation?
          </h2>
          <p class="text-xl mb-8 text-gray-200">
            Join 1,000+ developers already using WebDistiller to power their AI systems
          </p>
          <a href="/signup" class="inline-block px-8 py-4 bg-white text-purple-900 rounded-lg font-bold text-lg hover:bg-gray-100 transition glow">
            Start Free Trial - No Credit Card Required
          </a>
        </div>
      </section>

      <!-- Footer -->
      <footer class="py-12 bg-gray-900 border-t border-gray-800">
        <div class="max-w-6xl mx-auto px-4">
          <div class="grid md:grid-cols-4 gap-8">
            <div>
              <h3 class="font-bold text-xl mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                WebDistiller
              </h3>
              <p class="text-gray-400 text-sm">
                Transform documentation into LLM-ready knowledge graphs.
              </p>
            </div>
            
            <div>
              <h4 class="font-bold mb-4">Product</h4>
              <ul class="space-y-2 text-gray-400 text-sm">
                <li><a href="#features" class="hover:text-purple-400">Features</a></li>
                <li><a href="#pricing" class="hover:text-purple-400">Pricing</a></li>
                <li><a href="/docs" class="hover:text-purple-400">Documentation</a></li>
                <li><a href="/api" class="hover:text-purple-400">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="font-bold mb-4">Company</h4>
              <ul class="space-y-2 text-gray-400 text-sm">
                <li><a href="/about" class="hover:text-purple-400">About</a></li>
                <li><a href="/blog" class="hover:text-purple-400">Blog</a></li>
                <li><a href="/contact" class="hover:text-purple-400">Contact</a></li>
                <li><a href="https://github.com/michaelrapoport/WebDistiller" class="hover:text-purple-400">GitHub</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="font-bold mb-4">Legal</h4>
              <ul class="space-y-2 text-gray-400 text-sm">
                <li><a href="/privacy" class="hover:text-purple-400">Privacy</a></li>
                <li><a href="/terms" class="hover:text-purple-400">Terms</a></li>
                <li><a href="/security" class="hover:text-purple-400">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            © 2025 WebDistiller. Built with ❤️ using Cloudflare Workers & Firebase.
          </div>
        </div>
      </footer>
    </body>
    </html>
  `)
})

export { landingApp }
