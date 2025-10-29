import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { landingApp } from './landing'
import { authApp } from './auth'
import { dashboardApp } from './dashboard'
import { renderer } from './renderer'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

// Enable CORS for API routes
app.use('/api/*', cors())

// Mount sub-apps
app.route('/', landingApp)
app.route('/', authApp)
app.route('/', dashboardApp)

// API route to analyze URL and discover pages (with multi-LLM support)
app.post('/api/analyze', async (c) => {
  const { url, apiKey, provider = 'gemini' } = await c.req.json()
  
  if (!url || !apiKey) {
    return c.json({ error: 'URL and API key are required' }, 400)
  }

  try {
    // Fetch the initial page with retry logic
    const response = await fetchWithRetry(url)
    const html = await response.text()
    
    // Extract links from the page
    const links = extractLinks(html, url)
    
    // Use selected LLM to analyze the page structure
    const analysisPrompt = `Analyze this HTML content and the discovered links. Create a hierarchical tree structure of the documentation pages with their topics/subjects.

HTML Content (first 5000 chars):
${html.substring(0, 5000)}

Discovered Links:
${links.slice(0, 50).map(l => `- ${l.text}: ${l.url}`).join('\n')}

Return a JSON object with this structure:
{
  "rootTopic": "Main topic of this documentation",
  "pages": [
    {
      "url": "page url",
      "title": "page title",
      "topic": "what this page is about",
      "priority": "high|medium|low",
      "children": []
    }
  ]
}

Only include pages that are documentation/wiki/help content. Exclude navigation links, external sites, etc.`

    const analysisResult = await callLLM(provider, apiKey, analysisPrompt)

    return c.json({
      success: true,
      analysis: analysisResult,
      totalPages: countPages(analysisResult.pages)
    })
  } catch (error: any) {
    console.error('Analysis error:', error)
    return c.json({ 
      error: error.message || 'Failed to analyze URL',
      details: error.toString()
    }, 500)
  }
})

// API route to generate knowledge graph (with multi-LLM support)
app.post('/api/generate', async (c) => {
  const { pages, apiKey, rootUrl, provider = 'gemini' } = await c.req.json()
  
  if (!pages || !apiKey) {
    return c.json({ error: 'Pages and API key are required' }, 400)
  }

  try {
    const knowledgeGraph: any[] = []
    
    // Process each page with rate limiting
    for (const page of pages) {
      try {
        // Fetch page content with retry
        const response = await fetchWithRetry(page.url)
        const html = await response.text()
        
        // Use selected LLM to extract knowledge
        const extractionPrompt = `Extract all important information from this documentation page and format it as a comprehensive markdown document suitable for LLM context.

Page Title: ${page.title}
Page Topic: ${page.topic}
Page URL: ${page.url}

HTML Content:
${html.substring(0, 15000)}

Create a well-structured markdown document with:
1. Clear headings and subheadings
2. All important concepts, definitions, and explanations
3. Code examples (if any) in proper markdown code blocks
4. Lists and tables where appropriate
5. Cross-references to related topics
6. Any important warnings, notes, or tips

Format this as a standalone knowledge base entry that an LLM can understand and reference.`

        const markdown = await callLLM(provider, apiKey, extractionPrompt)
        
        knowledgeGraph.push({
          url: page.url,
          title: page.title,
          topic: page.topic,
          content: markdown,
          processed: true
        })
      } catch (error: any) {
        knowledgeGraph.push({
          url: page.url,
          title: page.title,
          topic: page.topic,
          error: error.message,
          processed: false
        })
      }
    }

    // Compile final knowledge graph markdown
    const finalMarkdown = compileKnowledgeGraph(knowledgeGraph, rootUrl)

    return c.json({
      success: true,
      knowledgeGraph: finalMarkdown,
      stats: {
        total: pages.length,
        processed: knowledgeGraph.filter(p => p.processed).length,
        failed: knowledgeGraph.filter(p => !p.processed).length
      }
    })
  } catch (error: any) {
    console.error('Generation error:', error)
    return c.json({ 
      error: error.message || 'Failed to generate knowledge graph',
      details: error.toString()
    }, 500)
  }
})

// API route to generate vector embeddings
app.post('/api/embeddings', async (c) => {
  const { text, provider = 'openai', apiKey } = await c.req.json()
  
  if (!text || !apiKey) {
    return c.json({ error: 'Text and API key are required' }, 400)
  }

  try {
    const embeddings = await generateEmbeddings(text, provider, apiKey)
    return c.json({ success: true, embeddings })
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

// Helper: Multi-LLM API caller with exponential backoff
async function callLLM(provider: string, apiKey: string, prompt: string, retries = 3): Promise<any> {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      switch (provider) {
        case 'gemini':
          return await callGemini(apiKey, prompt)
        case 'openai':
          return await callOpenAI(apiKey, prompt)
        case 'anthropic':
          return await callClaude(apiKey, prompt)
        case 'openrouter':
          return await callOpenRouter(apiKey, prompt)
        default:
          throw new Error(`Unsupported provider: ${provider}`)
      }
    } catch (error: any) {
      // Check if it's a rate limit error
      if (error.message.includes('rate limit') || error.message.includes('429')) {
        if (attempt < retries - 1) {
          // Exponential backoff: 2^attempt seconds
          const delayMs = Math.pow(2, attempt) * 1000
          console.log(`Rate limited, retrying in ${delayMs}ms...`)
          await sleep(delayMs)
          continue
        }
      }
      throw error
    }
  }
  throw new Error('Max retries exceeded')
}

// Gemini API caller
async function callGemini(apiKey: string, prompt: string): Promise<any> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.3,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 8192,
        }
      })
    }
  )

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.error?.message || 'Gemini API error')
  }

  const responseText = data.candidates[0].content.parts[0].text
  
  // Extract JSON from markdown code blocks if present
  const jsonMatch = responseText.match(/```json\n([\s\S]*?)\n```/) || responseText.match(/```\n([\s\S]*?)\n```/)
  if (jsonMatch) {
    return JSON.parse(jsonMatch[1])
  }
  
  // Try to parse as JSON directly
  try {
    return JSON.parse(responseText)
  } catch {
    // Return as plain text if not JSON
    return responseText
  }
}

// OpenAI API caller
async function callOpenAI(apiKey: string, prompt: string): Promise<any> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 8192
    })
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.error?.message || 'OpenAI API error')
  }

  const responseText = data.choices[0].message.content
  
  // Try to extract JSON
  const jsonMatch = responseText.match(/```json\n([\s\S]*?)\n```/)
  if (jsonMatch) {
    return JSON.parse(jsonMatch[1])
  }
  
  try {
    return JSON.parse(responseText)
  } catch {
    return responseText
  }
}

// Claude API caller
async function callClaude(apiKey: string, prompt: string): Promise<any> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-3-haiku-20240307',
      max_tokens: 8192,
      messages: [{ role: 'user', content: prompt }]
    })
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.error?.message || 'Claude API error')
  }

  const responseText = data.content[0].text
  
  const jsonMatch = responseText.match(/```json\n([\s\S]*?)\n```/)
  if (jsonMatch) {
    return JSON.parse(jsonMatch[1])
  }
  
  try {
    return JSON.parse(responseText)
  } catch {
    return responseText
  }
}

// OpenRouter API caller (200+ models)
async function callOpenRouter(apiKey: string, prompt: string, model = 'google/gemini-2.0-flash-exp:free'): Promise<any> {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'https://webdistiller.com',
      'X-Title': 'WebDistiller'
    },
    body: JSON.stringify({
      model: model,
      messages: [{ role: 'user', content: prompt }]
    })
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.error?.message || 'OpenRouter API error')
  }

  const responseText = data.choices[0].message.content
  
  const jsonMatch = responseText.match(/```json\n([\s\S]*?)\n```/)
  if (jsonMatch) {
    return JSON.parse(jsonMatch[1])
  }
  
  try {
    return JSON.parse(responseText)
  } catch {
    return responseText
  }
}

// Fetch with retry and exponential backoff
async function fetchWithRetry(url: string, retries = 3): Promise<Response> {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'WebDistiller/1.0'
        }
      })
      
      if (response.ok) {
        return response
      }
      
      if (response.status === 429) {
        // Rate limited
        if (attempt < retries - 1) {
          const delayMs = Math.pow(2, attempt) * 1000
          await sleep(delayMs)
          continue
        }
      }
      
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    } catch (error) {
      if (attempt === retries - 1) throw error
      await sleep(Math.pow(2, attempt) * 1000)
    }
  }
  throw new Error('Max retries exceeded')
}

// Generate embeddings
async function generateEmbeddings(text: string, provider: string, apiKey: string): Promise<number[]> {
  switch (provider) {
    case 'openai':
      const response = await fetch('https://api.openai.com/v1/embeddings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'text-embedding-3-small',
          input: text
        })
      })
      
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error?.message || 'OpenAI embeddings error')
      }
      
      return data.data[0].embedding
    
    default:
      throw new Error(`Embeddings not supported for provider: ${provider}`)
  }
}

// Helper functions
function extractLinks(html: string, baseUrl: string): Array<{url: string, text: string}> {
  const links: Array<{url: string, text: string}> = []
  const linkRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gi
  let match
  
  const base = new URL(baseUrl)
  const seenUrls = new Set<string>()
  
  while ((match = linkRegex.exec(html)) !== null) {
    try {
      let href = match[1]
      const text = match[2].replace(/<[^>]+>/g, '').trim()
      
      if (!href || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:')) {
        continue
      }
      
      const absoluteUrl = new URL(href, baseUrl).href
      const parsedUrl = new URL(absoluteUrl)
      
      if (parsedUrl.hostname === base.hostname && !seenUrls.has(absoluteUrl)) {
        seenUrls.add(absoluteUrl)
        links.push({ url: absoluteUrl, text })
      }
    } catch (e) {
      // Invalid URL, skip
    }
  }
  
  return links
}

function countPages(pages: any[]): number {
  let count = pages.length
  for (const page of pages) {
    if (page.children && page.children.length > 0) {
      count += countPages(page.children)
    }
  }
  return count
}

function compileKnowledgeGraph(entries: any[], rootUrl: string): string {
  const successful = entries.filter(e => e.processed)
  const failed = entries.filter(e => !e.processed)
  
  let markdown = `# Knowledge Graph Documentation\n\n`
  markdown += `**Source:** ${rootUrl}\n`
  markdown += `**Generated:** ${new Date().toISOString()}\n`
  markdown += `**Total Pages:** ${entries.length}\n`
  markdown += `**Successfully Processed:** ${successful.length}\n`
  markdown += `**Failed:** ${failed.length}\n\n`
  markdown += `---\n\n`
  markdown += `## Table of Contents\n\n`
  
  successful.forEach((entry, idx) => {
    markdown += `${idx + 1}. [${entry.title}](#${entry.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')})\n`
  })
  
  markdown += `\n---\n\n`
  
  successful.forEach(entry => {
    markdown += `## ${entry.title}\n\n`
    markdown += `**URL:** ${entry.url}\n`
    markdown += `**Topic:** ${entry.topic}\n\n`
    markdown += entry.content.replace(/^```markdown\n/, '').replace(/\n```$/, '') + '\n\n'
    markdown += `---\n\n`
  })
  
  if (failed.length > 0) {
    markdown += `## Failed Pages\n\n`
    failed.forEach(entry => {
      markdown += `- **${entry.title}** (${entry.url}): ${entry.error}\n`
    })
  }
  
  return markdown
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// Original app route for the generator
app.use(renderer)
app.get('/app', (c) => {
  return c.render(
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div class="container mx-auto px-4 py-8">
        <div class="text-center mb-8">
          <h1 class="text-5xl font-bold text-white mb-2">
            🧠 Knowledge Graph Generator
          </h1>
          <p class="text-gray-300 text-lg">
            Transform documentation into LLM-ready knowledge graphs
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          {/* Input Form */}
          <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 shadow-2xl border border-white/20">
            <div class="space-y-4">
              <div>
                <label class="block text-white font-semibold mb-2">
                  Documentation URL
                </label>
                <input
                  type="url"
                  id="urlInput"
                  placeholder="https://docs.example.com/guide"
                  class="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              
              <div>
                <label class="block text-white font-semibold mb-2">
                  LLM Provider
                </label>
                <select
                  id="providerSelect"
                  class="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="gemini">Google Gemini (Fast & Free)</option>
                  <option value="openai">OpenAI GPT-4</option>
                  <option value="anthropic">Anthropic Claude</option>
                  <option value="openrouter">OpenRouter (200+ models)</option>
                </select>
              </div>
              
              <div>
                <label class="block text-white font-semibold mb-2">
                  API Key
                  <span class="text-sm text-gray-400 ml-2">(or <a href="/dashboard?tab=api-keys" class="text-purple-300 hover:text-purple-200">manage keys</a>)</span>
                </label>
                <input
                  type="password"
                  id="apiKeyInput"
                  placeholder="Enter API key or use saved keys"
                  class="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <button
                onclick="analyzeUrl()"
                id="analyzeBtn"
                class="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg"
              >
                🔍 Analyze & Preview Structure
              </button>
            </div>
          </div>

          {/* Status Messages */}
          <div id="statusContainer" class="hidden mb-6">
            <div class="bg-blue-500/20 border border-blue-500/50 rounded-lg p-4">
              <p class="text-white" id="statusText">Analyzing...</p>
            </div>
          </div>

          {/* Tree Preview */}
          <div id="treeContainer" class="hidden mb-6">
            <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20">
              <h2 class="text-2xl font-bold text-white mb-4">📊 Discovered Structure</h2>
              <div id="treeContent" class="text-white space-y-2 max-h-96 overflow-y-auto"></div>
              <button
                onclick="startGeneration()"
                id="generateBtn"
                class="w-full mt-4 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg"
              >
                ✨ Generate Knowledge Graph
              </button>
            </div>
          </div>

          {/* Progress */}
          <div id="progressContainer" class="hidden mb-6">
            <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20">
              <h2 class="text-2xl font-bold text-white mb-4">⚡ Processing</h2>
              <div class="space-y-2">
                <div class="flex justify-between text-white">
                  <span id="progressText">Processing pages...</span>
                  <span id="progressPercent">0%</span>
                </div>
                <div class="w-full bg-gray-700 rounded-full h-4">
                  <div id="progressBar" class="bg-gradient-to-r from-green-500 to-teal-500 h-4 rounded-full transition-all" style="width: 0%"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Output */}
          <div id="outputContainer" class="hidden">
            <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20">
              <div class="flex justify-between items-center mb-4">
                <h2 class="text-2xl font-bold text-white">📝 Knowledge Graph</h2>
                <button
                  onclick="copyToClipboard()"
                  class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition-all"
                >
                  📋 Copy
                </button>
              </div>
              <div id="stats" class="text-sm text-gray-300 mb-4"></div>
              <textarea
                id="outputText"
                class="w-full h-96 px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-gray-100 font-mono text-sm"
                readonly
              ></textarea>
            </div>
          </div>
        </div>
      </div>

      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"></script>
      <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js"></script>
      <script src="/static/firebase-config.js"></script>
      <script src="/static/app.js"></script>
    </div>
  )
})

export default app
