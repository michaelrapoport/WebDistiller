![WebDistiller banner](assets/banner.png)

# WebDistiller

**Crawl documentation trees and compile structured, LLM-ready Markdown knowledge bases at the edge.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Hono-3178c6?style=flat-square&logo=typescript&logoColor=white)](package.json)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-f38020?style=flat-square&logo=cloudflare&logoColor=white)](wrangler.jsonc)
[![Sponsor](https://img.shields.io/badge/Sponsor-Michael%20Rapoport-ea4aaa?style=flat-square&logo=githubsponsors)](https://github.com/sponsors/michaelrapoport)

WebDistiller turns fragmented multi-page documentation, wikis, and help centers into consolidated Markdown knowledge files optimized for RAG pipelines and LLM context windows. Built with Hono for Cloudflare Pages, it discovers same-domain documentation links, lets you inspect the prioritized page tree, and extracts structured sections and code blocks on demand.

## What Makes It Different

- **Two-Stage Analyze-then-Generate Pipeline:** `/api/analyze` maps same-domain links into a priority-tagged hierarchy (`high`, `medium`, `low`) for review before `/api/generate` distills each page.
- **Multi-Provider BYOK Extraction:** Supports Google Gemini, OpenAI, Anthropic, and OpenRouter using user-supplied API keys directly in the dashboard.
- **Stateless Edge Architecture:** Runs on Cloudflare Pages via `@hono/vite-build` and Wrangler with optional Firebase Auth and Firestore integration.

## Key Capabilities

- **Intelligent Page Discovery:** Fetches root HTML, extracts same-domain links, and filters out non-documentation navigation noise.
- **Interactive Tree Preview:** Inspect discovered topics, URLs, and priority levels before committing API calls.
- **Structured Markdown Output:** Generates a single consolidated Markdown document with metadata, table of contents, code blocks, and cross-references.
- **Live Progress & Stats:** Tracks page-by-page extraction progress along with processed, failed, and total counts and one-click clipboard copy.

## Tech Stack

- **Runtime & Edge:** Hono (`^4.10.3`), Cloudflare Pages / Wrangler (`^4.4.0`)
- **Build & Tooling:** Vite (`^6.3.5`), `@hono/vite-build`, TypeScript
- **Data & Auth (Optional):** Firebase (`^12.4.0`), `@google-cloud/firestore`
- **UI:** Server-rendered Hono JSX views, Tailwind CSS (CDN), vanilla JS client

## Quick Start

```bash
npm install
npm run build
npm run dev
```

To preview with the Cloudflare Pages Wrangler runtime on port `3000`:

```bash
npm run dev:sandbox
```

## Documentation

- [Quick Start Guide](QUICKSTART.md)
- [Deployment Guide](DEPLOY.md)
- [Examples](EXAMPLES.md)
- [Firebase Setup](FIREBASE_SETUP.md)
- [Implementation Roadmap](IMPLEMENTATION_ROADMAP.md)
- [Phase 2 Summary](PHASE_2_SUMMARY.md)
- [Business Ideas](BUSINESS_IDEAS.md)

## Support

- **GitHub Sponsors:** https://github.com/sponsors/michaelrapoport
- **Buy Me a Coffee:** https://www.buymeacoffee.com/michaelrapoport
- **Ko-fi:** https://ko-fi.com/michaelrapoport
- **Crypto:**
  - **USDT:** `TRcCpEQnsUTQWg4axgpqmEkkh99uSP8rdC`
  - **FARTCOIN:** `CEA4ngqYSPNMSK381StNp13g6bioNCHBgATJzQYZNAAa`
  - **USDC:** `CEA4ngqYSPNMSK381StNp13g6bioNCHBgATJzQYZNAAa`
  - **ETC:** `0xdfd9ACEF59E0A7ed2F9911BdEEe59301Fae5e79c`

## Author & License

- **Author:** **Michael Rapoport** — michaelrapoport@gmail.com · https://github.com/michaelrapoport
- **License:** MIT License — see [LICENSE](LICENSE) for details.
