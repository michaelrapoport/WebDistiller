# 🧠 Knowledge Graph Generator
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Transform documentation sites into LLM-ready knowledge graphs powered by Gemini 2.0 Flash.

## Project Overview

**Goal**: Convert scattered documentation, wikis, and help centers into structured markdown knowledge bases optimized for LLM context windows.

**Why This Matters**: Documentation is usually fragmented across multiple pages. This tool intelligently crawls, analyzes, and consolidates that knowledge into a single, comprehensive markdown file that LLMs can consume efficiently for RAG systems, chatbots, or AI assistants.

## 🚀 Live URLs

- **GitHub**: https://github.com/michaelrapoport/WebDistiller
- **Sandbox Demo**: https://3000-ikiolelzlw3rq61evybxu-5185f4aa.sandbox.novita.ai
- **Status**: ✅ Active and running

## ✨ Features

### Currently Completed

✅ **Intelligent Page Discovery**
- Automatically discovers and maps documentation structure
- Uses Gemini to analyze and categorize pages
- Shows hierarchical tree preview before processing

✅ **Smart Content Extraction**
- Fetches and processes documentation pages
- Extracts key information, code examples, and concepts
- Formats everything as clean, structured markdown

✅ **LLM-Optimized Output**
- Generates comprehensive markdown documents
- Includes table of contents and cross-references
- Perfect format for context windows and RAG systems

✅ **Real-Time Progress Tracking**
- Visual tree of discovered pages with priority indicators
- Live progress bar during knowledge graph generation
- Success/failure stats for processed pages

✅ **Beautiful UI**
- Modern gradient design with Tailwind CSS
- Intuitive workflow: Analyze → Preview → Generate
- One-click copy to clipboard

## 📊 Data Architecture

**Input**: 
- Documentation URL (any wiki, docs site, knowledge base)
- Gemini API key for AI-powered analysis

**Processing Flow**:
1. Fetch initial page HTML
2. Extract all same-domain links
3. Use Gemini to analyze structure and categorize pages
4. Present hierarchical tree for user review
5. Process each page with Gemini to extract knowledge
6. Compile into structured markdown document

**Output**:
- Comprehensive markdown file with:
  - Metadata (source, date, stats)
  - Table of contents
  - Structured sections for each page
  - Code examples in proper blocks
  - Cross-references and related topics

**Storage**: Runs entirely on Cloudflare Workers edge - no database needed, stateless architecture

## 🎯 API Endpoints

### POST `/api/analyze`
Analyzes URL and discovers documentation structure.

**Request**:
```json
{
  "url": "https://docs.example.com",
  "apiKey": "your-gemini-api-key"
}
```

**Response**:
```json
{
  "success": true,
  "analysis": {
    "rootTopic": "Main Documentation Topic",
    "pages": [
      {
        "url": "https://docs.example.com/guide",
        "title": "Getting Started",
        "topic": "Introduction and setup",
        "priority": "high",
        "children": []
      }
    ]
  },
  "totalPages": 15
}
```

### POST `/api/generate`
Generates knowledge graph from analyzed pages.

**Request**:
```json
{
  "pages": [...],
  "apiKey": "your-gemini-api-key",
  "rootUrl": "https://docs.example.com"
}
```

**Response**:
```json
{
  "success": true,
  "knowledgeGraph": "# Knowledge Graph Documentation\n...",
  "stats": {
    "total": 15,
    "processed": 14,
    "failed": 1
  }
}
```

## 🎮 User Guide

### Step 1: Get a Gemini API Key
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create a new API key (free tier available)
3. Copy your API key

### Step 2: Analyze Documentation
1. Paste the documentation URL (e.g., `https://docs.example.com/guide`)
2. Enter your Gemini API key
3. Click "🔍 Analyze & Preview Structure"
4. Wait while Gemini analyzes the page structure (~10-20 seconds)

### Step 3: Review Discovery Tree
- See all discovered pages in a hierarchical tree
- Pages are color-coded by priority:
  - 🔴 High priority (core documentation)
  - 🟡 Medium priority (important pages)
  - 🟢 Low priority (supplementary content)
- Each page shows its topic/subject

### Step 4: Generate Knowledge Graph
1. Click "✨ Generate Knowledge Graph"
2. Watch real-time progress as pages are processed
3. Processing time: ~2-5 seconds per page
4. View completion stats (processed/failed/total)

### Step 5: Use Your Knowledge Graph
1. Copy the markdown output with one click
2. Use it for:
   - LLM context files
   - RAG system knowledge bases
   - AI chatbot training data
   - Documentation consolidation
   - Team knowledge sharing

## 💡 Use Cases & Money-Making Opportunities

### Immediate Use Cases
1. **SaaS Documentation Consolidation**: Convert Stripe, Twilio, AWS docs into LLM-friendly formats
2. **Enterprise Knowledge Bases**: Transform company wikis into AI-accessible knowledge
3. **Tutorial Aggregation**: Collect scattered tutorials into comprehensive guides
4. **API Documentation**: Create unified API references for developers

### 💰 Business Opportunities (Untapped Market!)

**Problem**: Companies struggle to make their documentation LLM-ready for AI assistants. Manual consolidation is tedious.

**Solutions You Could Build**:

1. **Documentation-as-a-Service SaaS** ($49-299/month)
   - Automated daily syncs of documentation changes
   - Multi-source aggregation (docs + GitHub + Notion + Confluence)
   - Team collaboration features
   - API for programmatic access
   - Webhook notifications on changes

2. **AI Support Bot Foundation** ($99-499/month per bot)
   - Turn any company's docs into a custom support chatbot
   - Auto-update knowledge base from docs changes
   - Embed widget for websites
   - Analytics on common questions
   - Integration with Zendesk/Intercom

3. **Developer Tools Integration** ($29/month per developer)
   - VS Code extension: instant docs in editor
   - CLI tool: search docs from terminal
   - IDE autocomplete using doc knowledge
   - GitHub Action: auto-update docs on commits

4. **Enterprise Knowledge Management** (Enterprise $5k-50k/year)
   - Multi-tenant platform for large orgs
   - Role-based access control
   - Compliance & audit logs
   - Custom Gemini model fine-tuning
   - White-label solutions

**Why This is Underexploited**:
- Most companies still do docs manually
- No easy tool to make docs AI-ready
- Growing demand for RAG/LLM implementations
- Enterprise AI adoption is exploding

## 🔧 Tech Stack

- **Backend**: Hono (lightweight edge framework)
- **Frontend**: TailwindCSS + Vanilla JavaScript
- **AI**: Google Gemini 2.0 Flash (fast, cheap, powerful)
- **Deployment**: Cloudflare Pages (global edge network)
- **Language**: TypeScript

## 🚀 Deployment

### Local Development
```bash
npm run build
pm2 start ecosystem.config.cjs
```

### Production Deployment to Cloudflare Pages
```bash
# Build the project
npm run build

# Deploy to Cloudflare
npx wrangler pages deploy dist --project-name webapp
```

## 📈 Features Not Yet Implemented

⏳ **Streaming Response**: Real-time page processing updates (currently batch processes)
⏳ **Rate Limiting**: Protect against API quota exhaustion
⏳ **Multiple LLM Support**: Add support for Claude, GPT-4, etc.
⏳ **Saved Configurations**: Remember user's API keys and preferences (encrypted)
⏳ **Scheduled Syncing**: Auto-refresh knowledge graphs on schedule
⏳ **Export Formats**: Support JSON, PDF, plain text exports
⏳ **Advanced Filtering**: Let users exclude/include specific page patterns
⏳ **Diff Detection**: Show what changed since last generation
⏳ **Vector Embedding**: Generate embeddings for semantic search
⏳ **Custom Prompts**: Let users customize extraction prompts

## 🎯 Recommended Next Steps

1. **Add Rate Limiting**: Implement request throttling to prevent API quota issues
2. **Streaming Updates**: Use Server-Sent Events for real-time page processing
3. **User Authentication**: Add account system to save configurations
4. **Payment Integration**: Add Stripe for monetization
5. **Browser Extension**: Create Chrome extension for one-click doc capture
6. **API Rate Optimization**: Batch multiple pages per Gemini call
7. **Error Recovery**: Add retry logic and better error handling
8. **Analytics**: Track usage patterns and popular documentation sources

## 🔐 Security Notes

- API keys are never stored on the server
- All processing happens on-demand
- No persistent storage of user data
- Cloudflare Workers provide edge security

## 📝 Last Updated

**Date**: 2025-10-29
**Version**: 2.0.0
**Status**: ✅ Production-ready SaaS Platform

---

## ☕ Support This Project

If you find WebDistiller useful and would like to support its development, consider buying me a coffee! Your support helps keep this project maintained and growing. 🙏

**Crypto Donations**:

- **Bitcoin (BTC)**: `19ZDZWMcUYhwPaHSft7ghB1cuYctBA4VYS`
- **Ethereum (ETH)**: `0x0714d7d7bdad64cee9da5ce24f7578acf4b861d0`
- **Tezos (XTZ)**: `tz1bWf2GpN49cxUujBs2rDd852bbDgjKbWWo`

Every contribution is appreciated and helps fund:
- 🔧 Ongoing maintenance and bug fixes
- ✨ New feature development
- 📚 Better documentation
- 🚀 Infrastructure costs
- ☕ Coffee for late-night coding sessions!

---

Built with ⚡ on Cloudflare Workers | Powered by 🧠 Gemini 2.0 Flash
