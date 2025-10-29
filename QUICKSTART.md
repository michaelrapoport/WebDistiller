# ⚡ Quick Start Guide

Get your Knowledge Graph Generator running in 5 minutes!

## 🎯 What You'll Build

A webapp that transforms documentation sites into LLM-ready knowledge graphs using Gemini AI.

## 📋 Prerequisites

- Node.js 18+ installed
- A Gemini API key ([get one free here](https://aistudio.google.com/app/apikey))
- Basic understanding of documentation sites

## 🚀 Getting Started

### Option 1: Use the Live Demo (Easiest!)

Just visit the live URL:
```
https://3000-ikiolelzlw3rq61evybxu-5185f4aa.sandbox.novita.ai
```

1. Paste a documentation URL (e.g., `https://hono.dev/docs`)
2. Enter your Gemini API key
3. Click "Analyze" → Review tree → Click "Generate"
4. Copy the markdown output!

**Done in 2 minutes!** ✅

---

### Option 2: Run Locally

#### Step 1: Clone/Download
```bash
cd /home/user/webapp
```

#### Step 2: Install Dependencies
```bash
npm install
```

#### Step 3: Build
```bash
npm run build
```

#### Step 4: Start Development Server
```bash
# Option A: Using wrangler directly
npm run dev:sandbox

# Option B: Using PM2 (recommended)
pm2 start ecosystem.config.cjs
```

#### Step 5: Open in Browser
```
http://localhost:3000
```

**Done in 5 minutes!** ✅

---

## 🎬 Your First Knowledge Graph

### Example 1: Small Documentation (Hono)

**URL**: `https://hono.dev/docs`
**Time**: ~2 minutes
**Pages**: ~20
**Output**: ~50KB markdown

Perfect for testing!

### Example 2: Medium Documentation (Vite)

**URL**: `https://vitejs.dev/guide`
**Time**: ~5 minutes  
**Pages**: ~40
**Output**: ~100KB markdown

Good comprehensive example.

### Example 3: Large Documentation (Next.js)

**URL**: `https://nextjs.org/docs`
**Time**: ~15 minutes
**Pages**: ~100+
**Output**: ~300KB+ markdown

⚠️ **Warning**: Uses significant API quota!

---

## 🔑 Getting Your Gemini API Key

1. Visit: https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Select "Create API key in new project"
4. Copy your key
5. **Important**: Keep it secret! Never commit to Git.

**Free Tier Limits**:
- 15 requests/minute
- 1,500 requests/day
- 1 million tokens/day

**Cost for Paid Tier**: 
- $0.00 - $0.01 per request (very cheap!)

---

## 📖 How It Works

### Step 1: Analyze 🔍
```
Input: Documentation URL + API Key
↓
System fetches the page
↓
Extracts all same-domain links
↓
Gemini analyzes structure & categorizes pages
↓
Output: Hierarchical tree with topics
```

### Step 2: Preview 📊
```
Review the discovered pages
↓
See priority levels (high/medium/low)
↓
Understand what will be processed
↓
Decide to proceed or adjust URL
```

### Step 3: Generate ✨
```
For each page:
  ↓
  Fetch page content
  ↓
  Send to Gemini for extraction
  ↓
  Format as markdown section
  ↓
Compile all sections into one document
↓
Output: Complete knowledge graph!
```

---

## 🎨 UI Overview

### Main Input Section
- **Documentation URL**: Where to start crawling
- **Gemini API Key**: Your AI key (not stored)
- **Analyze Button**: Starts the discovery process

### Tree Preview
- **Root Topic**: Main subject of documentation
- **Hierarchical Tree**: All discovered pages
- **Priority Indicators**: 🔴 High, 🟡 Medium, 🟢 Low
- **Generate Button**: Starts knowledge graph creation

### Progress Section
- **Progress Bar**: Real-time completion percentage
- **Status Text**: What's currently happening
- **Error Messages**: If something goes wrong

### Output Section
- **Statistics**: Pages processed/failed/total
- **Markdown Output**: Your knowledge graph!
- **Copy Button**: One-click copy to clipboard

---

## 🐛 Common Issues

### "Gemini API error"
**Solution**: 
- Check your API key is correct
- Verify you haven't exceeded quota
- Try again in a few minutes

### "Failed to analyze URL"
**Solution**:
- Ensure URL is publicly accessible
- Try adding `https://` if missing
- Check if site blocks crawlers

### "Too many pages discovered"
**Solution**:
- Use a more specific URL (e.g., `/docs/guide` instead of `/docs`)
- Start with smaller documentation sites
- Consider processing in batches

### Output is incomplete
**Solution**:
- Check "Failed Pages" section
- Some pages may have rate limits
- Retry with smaller batch

---

## 💡 Pro Tips

### 1. Start Small
Begin with 10-20 page documentation sites to test.

### 2. Use Specific URLs
Instead of `https://example.com`, use `https://example.com/docs/getting-started`

### 3. Monitor API Usage
Check your quota at: https://aistudio.google.com/app/apikey

### 4. Save Your Output
Copy to a `.md` file immediately after generation.

### 5. Batch Processing
For large sites, process sections separately:
- `/docs/api` 
- `/docs/guides`
- `/docs/tutorials`

### 6. Optimize for LLMs
The output is already optimized, but you can:
- Remove unnecessary sections manually
- Add custom instructions at the top
- Split into smaller context windows if needed

---

## 🔄 Workflow Example

Real example with Hono documentation:

```bash
# 1. Start service
npm run build
pm2 start ecosystem.config.cjs

# 2. Open browser
http://localhost:3000

# 3. Enter details
URL: https://hono.dev/docs
API Key: [your-key]

# 4. Click "Analyze"
⏱️ Wait ~15 seconds

# 5. Review tree
📊 See ~20 pages discovered
Topics: Getting Started, Routing, Middleware, etc.

# 6. Click "Generate"
⏱️ Wait ~2 minutes

# 7. Copy output
📋 ~50KB of markdown
Save to: hono-knowledge-graph.md

# 8. Use it!
- Feed to ChatGPT/Claude
- Build RAG system
- Create support bot
- Train custom model
```

**Total time**: ~5 minutes including waiting! 🎉

---

## 📚 Next Steps

### Learn More
- Read [EXAMPLES.md](./EXAMPLES.md) for detailed use cases
- Check [BUSINESS_IDEAS.md](./BUSINESS_IDEAS.md) for monetization strategies
- Review [README.md](./README.md) for full documentation

### Customize
- Edit `src/index.tsx` to change extraction logic
- Modify `public/static/app.js` to adjust UI behavior
- Update prompts to focus on specific information types

### Deploy
```bash
# Deploy to Cloudflare Pages
npm run deploy
```

### Share
- Tweet about your knowledge graphs
- Show your use case
- Help others discover this tool!

---

## 🆘 Need Help?

**Check Documentation**:
- README.md - Full project docs
- EXAMPLES.md - Detailed examples
- BUSINESS_IDEAS.md - Monetization strategies

**Common Questions**:

**Q: Can I process private documentation?**
A: Yes! Run locally and use your own API key. Data never leaves your machine (except to Gemini).

**Q: What LLMs work with the output?**
A: All of them! The markdown format works with ChatGPT, Claude, Gemini, Llama, Mistral, etc.

**Q: Can I customize the extraction?**
A: Absolutely! Edit the prompts in `src/index.tsx`.

**Q: How much does Gemini cost?**
A: Free tier handles 1,500 requests/day. Paid tier is ~$0.01 per request (very cheap).

**Q: Can I use this commercially?**
A: Yes! The code is yours to use. See BUSINESS_IDEAS.md for monetization strategies.

---

## 🎉 Success!

You now have a working knowledge graph generator!

**What to do next**:
1. Generate your first knowledge graph
2. Share your results
3. Explore business opportunities
4. Build something amazing!

**Remember**: This is just the MVP. The real value comes from how YOU use it!

Happy generating! 🚀🧠

---

**Quick Links**:
- 🌐 Live Demo: https://3000-ikiolelzlw3rq61evybxu-5185f4aa.sandbox.novita.ai
- 🔑 Get API Key: https://aistudio.google.com/app/apikey
- 📖 Full Docs: README.md
- 💡 Examples: EXAMPLES.md
- 💰 Business Ideas: BUSINESS_IDEAS.md
