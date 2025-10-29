# 🚀 Deployment Guide

Complete guide to deploying your Knowledge Graph Generator to production.

## 📋 Pre-Deployment Checklist

### ✅ Code Ready
- [x] All features implemented
- [x] Code tested locally
- [x] No console errors
- [x] Git repository initialized
- [x] All files committed

### ✅ Documentation Ready
- [x] README.md complete
- [x] QUICKSTART.md for users
- [x] EXAMPLES.md with use cases
- [x] BUSINESS_IDEAS.md for monetization

### ✅ Dependencies
- [x] All npm packages installed
- [x] No security vulnerabilities
- [x] Build process working
- [x] PM2 config for local dev

---

## 🌍 Deployment Options

### Option 1: Cloudflare Pages (Recommended) ⭐

**Why Cloudflare Pages?**
- ✅ Global edge network (fast worldwide)
- ✅ Unlimited bandwidth on free tier
- ✅ Automatic HTTPS
- ✅ Zero cold starts
- ✅ Built-in DDoS protection
- ✅ Perfect for Hono apps
- ✅ Free tier is generous

**Cost**: 
- Free tier: 500 builds/month, unlimited requests
- Paid: $20/month for advanced features

#### Step-by-Step Deployment

1. **Setup Cloudflare API Key**
   ```bash
   # Call the setup function first (required!)
   # This will guide you to the Deploy tab if not configured
   ```

2. **Build the Project**
   ```bash
   cd /home/user/webapp
   npm run build
   ```

3. **Test Build Locally**
   ```bash
   npx wrangler pages dev dist --port 3000
   # Open http://localhost:3000 and test
   ```

4. **Create Cloudflare Pages Project**
   ```bash
   # Read or set project name
   npx wrangler pages project create webapp \
     --production-branch main \
     --compatibility-date 2024-01-01
   ```

5. **Deploy to Production**
   ```bash
   npx wrangler pages deploy dist --project-name webapp
   ```

6. **Get Your Live URLs**
   ```
   Production: https://webapp.pages.dev
   Branch: https://main.webapp.pages.dev
   ```

7. **Test Live Deployment**
   ```bash
   curl https://webapp.pages.dev
   ```

**Deployment Time**: ~2 minutes

**Custom Domain** (Optional):
```bash
npx wrangler pages domain add yourdomain.com --project-name webapp
```

---

### Option 2: Vercel

**Why Vercel?**
- ✅ Zero-config deployments
- ✅ Automatic HTTPS
- ✅ Built-in analytics
- ✅ Great for frontend apps

**Cost**: Free tier, $20/month Pro

#### Quick Deploy
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts
# Done in 1 minute!
```

**Live URL**: `https://webapp.vercel.app`

---

### Option 3: Netlify

**Why Netlify?**
- ✅ Simple deployment
- ✅ Form handling
- ✅ Serverless functions

**Cost**: Free tier, $19/month Pro

#### Quick Deploy
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod

# Follow prompts
```

**Live URL**: `https://webapp.netlify.app`

---

### Option 4: Self-Hosted (VPS)

**Why Self-Hosted?**
- ✅ Full control
- ✅ No vendor lock-in
- ✅ Can customize server

**Cost**: $5-20/month (DigitalOcean, AWS EC2, etc.)

#### Deploy to Ubuntu Server

1. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Install PM2**
   ```bash
   sudo npm install -g pm2
   ```

3. **Clone/Upload Code**
   ```bash
   git clone <your-repo-url> /var/www/webapp
   cd /var/www/webapp
   npm install
   npm run build
   ```

4. **Start with PM2**
   ```bash
   pm2 start ecosystem.config.cjs
   pm2 save
   pm2 startup
   ```

5. **Setup Nginx Reverse Proxy**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

**Live URL**: `https://yourdomain.com`

---

## 🔐 Environment Variables (For Future Features)

If you add authentication or API key storage:

**Cloudflare Pages**:
```bash
npx wrangler pages secret put API_KEY --project-name webapp
npx wrangler pages secret put DATABASE_URL --project-name webapp
```

**Vercel**:
```bash
vercel env add API_KEY production
vercel env add DATABASE_URL production
```

**Netlify**:
```bash
netlify env:set API_KEY "your-key" --context production
netlify env:set DATABASE_URL "your-url" --context production
```

---

## 📊 Post-Deployment

### 1. Test Everything
```bash
# Test home page
curl https://your-domain.com

# Test API endpoint (requires API key)
curl -X POST https://your-domain.com/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"url":"https://hono.dev/docs","apiKey":"test"}'
```

### 2. Monitor Performance
- Check response times
- Monitor API usage
- Track error rates
- Set up alerts

### 3. Setup Analytics (Optional)

**Cloudflare Analytics** (Built-in):
- Already enabled on Cloudflare Pages
- View in dashboard

**Google Analytics** (Add to renderer.tsx):
```tsx
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>{`
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
`}</script>
```

**Plausible Analytics** (Privacy-focused):
```tsx
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

### 4. Setup Monitoring (Optional)

**UptimeRobot** (Free):
- Monitor uptime
- Get alerts if down
- https://uptimerobot.com

**Better Uptime** (Paid):
- Advanced monitoring
- Status page
- https://betteruptime.com

---

## 🔄 Continuous Deployment

### GitHub Actions (Cloudflare)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name webapp
```

**Setup**:
1. Add secrets to GitHub repo:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
2. Push to main branch
3. Automatic deployment! 🎉

---

## 🐛 Troubleshooting Deployment

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Deployment Succeeds but Site Doesn't Load
- Check Cloudflare Pages dashboard for errors
- Verify build output directory is `dist`
- Check browser console for errors

### API Routes Return 404
- Verify `_worker.js` exists in dist
- Check `wrangler.jsonc` configuration
- Ensure routes are properly defined

### Slow Performance
- Enable Cloudflare caching
- Optimize images
- Minify assets
- Use CDN for external libraries

---

## 📈 Scaling Considerations

### Free Tier Limits

**Cloudflare Pages**:
- 500 builds/month
- Unlimited requests
- 100,000 writes/day (KV)

**Gemini API**:
- Free: 1,500 requests/day
- Paid: Pay per use (~$0.01/request)

### When to Upgrade

**Signs you need paid tier**:
- 500+ builds/month (add caching)
- 1,500+ doc generations/day
- Need faster build times
- Want advanced features

**Upgrade Path**:
1. Start on free tier (validate idea)
2. Upgrade Gemini ($10-50/month)
3. Upgrade Cloudflare ($20/month)
4. Add caching layer ($50/month)
5. Enterprise solutions ($500+/month)

---

## 🎯 Production Checklist

Before going live:

### Performance
- [ ] Build size < 10MB
- [ ] Page load < 2 seconds
- [ ] API response < 5 seconds
- [ ] No memory leaks

### Security
- [ ] HTTPS enabled
- [ ] API keys not in code
- [ ] Rate limiting implemented (future)
- [ ] CORS configured properly

### User Experience
- [ ] Error messages clear
- [ ] Loading states visible
- [ ] Mobile responsive
- [ ] Works in all browsers

### Business
- [ ] Analytics tracking
- [ ] Monitoring setup
- [ ] Backup plan
- [ ] Support channel

---

## 🚀 Launch Strategy

### Soft Launch (Week 1)
1. Deploy to Cloudflare Pages
2. Share with 10 friends
3. Get feedback
4. Fix critical bugs

### Public Launch (Week 2)
1. Post on Twitter/X
2. Submit to Product Hunt
3. Share on Reddit (r/webdev, r/programming)
4. Post on Hacker News
5. Share in Discord communities

### Marketing (Ongoing)
1. Write blog posts
2. Create video tutorials
3. Share use cases
4. Engage with users
5. Iterate based on feedback

---

## 💡 Quick Deploy Commands

**Cloudflare Pages** (Recommended):
```bash
cd /home/user/webapp
npm run build
npx wrangler pages deploy dist --project-name webapp
```

**Vercel**:
```bash
vercel --prod
```

**Netlify**:
```bash
netlify deploy --prod
```

---

## 🎉 Deployed!

Congratulations! Your Knowledge Graph Generator is now live!

**Share your deployment**:
- Tweet it! 🐦
- Show it on LinkedIn 💼
- Demo it to friends 🎬
- Get feedback 📝

**Next steps**:
1. Monitor initial users
2. Fix any issues
3. Add requested features
4. Start monetizing!

Your webapp is now accessible to the world! 🌍🚀

---

**Need help?** Check the other docs:
- README.md - Full documentation
- QUICKSTART.md - Getting started
- EXAMPLES.md - Usage examples
- BUSINESS_IDEAS.md - Monetization strategies
