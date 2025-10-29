# 📚 Knowledge Graph Generator - Usage Examples

## Example Documentation Sites to Try

### 1. Small Documentation Sites (5-15 pages)
Perfect for testing and quick results:

- **Hono Documentation**: https://hono.dev/docs
- **Vite Guide**: https://vitejs.dev/guide
- **Cloudflare Workers**: https://developers.cloudflare.com/workers

### 2. Medium-Sized Knowledge Bases (15-50 pages)
Good for comprehensive knowledge graphs:

- **Next.js Docs**: https://nextjs.org/docs
- **React Documentation**: https://react.dev/learn
- **Tailwind CSS**: https://tailwindcss.com/docs

### 3. Large Documentation Sites (50+ pages)
⚠️ Warning: These will consume significant API quota!

- **AWS Documentation**: https://docs.aws.amazon.com/
- **Stripe API**: https://stripe.com/docs/api
- **PostgreSQL Docs**: https://www.postgresql.org/docs

## Step-by-Step Example

Let's walk through generating a knowledge graph for Hono documentation:

### Step 1: Setup
1. Open the app: https://3000-ikiolelzlw3rq61evybxu-5185f4aa.sandbox.novita.ai
2. Get Gemini API key from: https://aistudio.google.com/app/apikey

### Step 2: Analyze
```
URL: https://hono.dev/docs
API Key: [your-gemini-api-key]
```

**Expected Output** (after ~15 seconds):
- Root Topic: "Hono Web Framework Documentation"
- Discovered ~20-30 pages
- Hierarchical tree showing:
  - 🔴 Getting Started (high priority)
  - 🔴 API Reference (high priority)
  - 🟡 Guides & Tutorials (medium priority)
  - 🟢 Examples (low priority)

### Step 3: Generate
Click "✨ Generate Knowledge Graph"

**Processing Time**: ~1-2 minutes for ~20 pages
**Output Size**: ~50-100KB of markdown

### Step 4: Use the Output

**Example Output Structure**:
```markdown
# Knowledge Graph Documentation

**Source:** https://hono.dev/docs
**Generated:** 2025-10-29T11:30:00.000Z
**Total Pages:** 20
**Successfully Processed:** 19
**Failed:** 1

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Routing](#routing)
3. [Middleware](#middleware)
...

---

## Getting Started

**URL:** https://hono.dev/docs/getting-started
**Topic:** Introduction to Hono framework

### Overview
Hono is a small, simple, and ultrafast web framework...

### Installation
\`\`\`bash
npm install hono
\`\`\`

### Quick Start
\`\`\`typescript
import { Hono } from 'hono'
const app = new Hono()
...
\`\`\`

---
```

## Use Cases

### 1. Building an AI Chatbot
```javascript
// Use the knowledge graph as context for your LLM
const knowledgeGraph = `[your generated markdown]`

const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [
    {
      role: "system",
      content: `You are a helpful assistant with access to this documentation: ${knowledgeGraph}`
    },
    {
      role: "user",
      content: "How do I create middleware in Hono?"
    }
  ]
})
```

### 2. RAG System with Vector Database
```python
# Split and embed the knowledge graph
from langchain.text_splitter import MarkdownTextSplitter
from langchain.vectorstores import Pinecone

splitter = MarkdownTextSplitter(chunk_size=1000)
docs = splitter.split_text(knowledge_graph)

# Create vector embeddings
vectorstore = Pinecone.from_documents(docs, embeddings)

# Query with semantic search
results = vectorstore.similarity_search(
    "How do I handle CORS in Hono?"
)
```

### 3. Documentation Search Tool
```javascript
// Simple client-side search
function searchDocs(query) {
  const lines = knowledgeGraph.split('\n')
  const results = lines
    .filter(line => line.toLowerCase().includes(query.toLowerCase()))
    .map(line => ({ 
      line, 
      context: getContext(line) 
    }))
  return results
}
```

### 4. Automated Documentation Updates
```javascript
// Schedule daily knowledge graph refresh
async function syncDocumentation() {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    body: JSON.stringify({
      url: 'https://docs.myapp.com',
      apiKey: process.env.GEMINI_API_KEY
    })
  })
  
  const { analysis } = await response.json()
  
  // Generate fresh knowledge graph
  await generateKnowledgeGraph(analysis.pages)
  
  // Update vector database
  await updateVectorStore()
}
```

## Tips for Best Results

### 1. Choose Good Starting URLs
✅ **Good**:
- https://docs.example.com/guide
- https://example.com/docs/introduction
- https://example.com/wiki/home

❌ **Avoid**:
- https://example.com (too broad, will find non-doc links)
- https://example.com/blog (not documentation)
- https://example.com/docs?page=random (dynamic URLs)

### 2. Monitor API Usage
- Gemini Flash free tier: 15 requests/minute, 1500/day
- Each page = 2 API calls (analyze + extract)
- 50 pages = ~100 API calls (~7 minutes at max rate)

### 3. Handle Large Sites
For sites with 100+ pages:
1. Start with a specific section URL
2. Process in batches (analyze once, generate 20 pages at a time)
3. Consider using Gemini Pro for larger context windows

### 4. Optimize Extraction
The system extracts:
- ✅ Main content sections
- ✅ Code examples
- ✅ Lists and tables
- ✅ Important notes/warnings
- ❌ Navigation menus
- ❌ Footer content
- ❌ Advertisement sections

## Troubleshooting

### "Gemini API error"
- Check your API key is valid
- Verify you haven't exceeded quota
- Ensure the URL is accessible

### "Failed to analyze URL"
- Make sure URL is publicly accessible
- Check if site blocks automated access (robots.txt)
- Try a different starting page

### "Too many pages discovered"
- Start with a more specific URL (e.g., /docs/guide instead of /docs)
- Use a smaller documentation site for testing
- Consider processing in smaller batches

### Output is incomplete
- Some pages may fail due to rate limits
- Check the "Failed Pages" section in output
- Retry failed pages individually

## Advanced: Extending the System

### Add Custom Extraction Logic
Edit `src/index.tsx` to customize the extraction prompt:

```typescript
const extractionPrompt = `
  Extract information from this page with focus on:
  1. API endpoints and parameters
  2. Configuration options
  3. Common gotchas and troubleshooting
  4. [YOUR CUSTOM REQUIREMENTS]
  
  ...
`
```

### Support Multiple LLM Providers
Add Claude, GPT-4, or other models:

```typescript
async function extractWithClaude(content: string) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      model: 'claude-3-sonnet-20240229',
      messages: [{ role: 'user', content: extractionPrompt }]
    })
  })
  
  return await response.json()
}
```

### Add Vector Embeddings
Generate embeddings for semantic search:

```typescript
app.post('/api/embed', async (c) => {
  const { knowledgeGraph, apiKey } = await c.req.json()
  
  // Split into chunks
  const chunks = splitMarkdown(knowledgeGraph, 1000)
  
  // Generate embeddings
  const embeddings = await Promise.all(
    chunks.map(chunk => generateEmbedding(chunk, apiKey))
  )
  
  return c.json({ embeddings })
})
```

## Questions?

This tool is designed to be simple but powerful. If you have questions or want to extend it for your use case, the code is well-commented and easy to modify!

Happy knowledge graph generation! 🚀
