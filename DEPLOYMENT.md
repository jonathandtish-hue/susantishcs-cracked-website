# 🚀 Deployment Guide

This guide covers different deployment options for your practitioner website.

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- ✅ All personal information in `/data/practitioner.json` is correct
- ✅ Profile photo and logo are added to `/public` folder
- ✅ Contact email is working
- ✅ Site builds successfully: `npm run build`
- ✅ All links are tested and working
- ✅ Images are optimized (< 200KB each)
- ✅ SEO metadata is filled in
- ✅ Mobile responsive design is tested

## 🎯 Recommended: Vercel

**Best for**: Easiest deployment with automatic SSL and global CDN

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Your site is live!**
   - URL: `your-project.vercel.app`
   - Automatic HTTPS
   - Automatic redeployment on git push

### Custom Domain on Vercel

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records at your domain registrar:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
5. Wait for DNS propagation (up to 48 hours)

## 🟦 Alternative: Netlify

**Best for**: Similar to Vercel with drag-and-drop deployment

### Steps:

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub
   - Select your repository
   - Build settings (auto-detected):
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

3. **Custom Domain**
   - In Netlify dashboard → "Domain settings"
   - Click "Add custom domain"
   - Follow DNS configuration instructions

## 🐳 Alternative: Docker

**Best for**: Self-hosting or specific infrastructure needs

### Dockerfile

Create `Dockerfile` in project root:

```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

### Deploy:

```bash
docker-compose up -d
```

## ☁️ Alternative: AWS Amplify

**Best for**: AWS ecosystem integration

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click "New app" → "Host web app"
3. Connect your GitHub repository
4. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
5. Deploy

## 🔧 Environment Variables

If using environment variables (API keys, etc.):

### Vercel
1. Project Settings → Environment Variables
2. Add each variable
3. Redeploy

### Netlify
1. Site Settings → Environment Variables
2. Add each variable
3. Redeploy

### Local Development
Create `.env.local`:
```
DATA_SOURCE=local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 📊 Post-Deployment

### 1. Test Everything

- ✅ All pages load correctly
- ✅ Images display properly
- ✅ Links work
- ✅ Contact form submits (if implemented)
- ✅ Mobile responsive
- ✅ SEO metadata appears in social media previews

### 2. Set Up Analytics

**Google Analytics**:
1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get tracking ID (G-XXXXXXXXXX)
3. Add to environment variables
4. Implement tracking in layout.tsx

**Vercel Analytics** (recommended):
- Automatically enabled for Vercel deployments
- View in Vercel dashboard

### 3. Submit to Search Engines

**Google Search Console**:
1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add your property (domain or URL)
3. Verify ownership
4. Submit sitemap: `yourdomain.com/sitemap.xml`

**Bing Webmaster Tools**:
1. Go to [bing.com/webmasters](https://www.bing.com/webmasters)
2. Add your site
3. Submit sitemap

### 4. Performance Testing

Test your site:
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

Aim for:
- ✅ 90+ PageSpeed score
- ✅ < 3 second load time
- ✅ All green Core Web Vitals

## 🔒 Security

### SSL/HTTPS
- Vercel/Netlify: Automatic
- Self-hosted: Use [Let's Encrypt](https://letsencrypt.org/)

### Security Headers
Add to `next.config.ts`:

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
};
```

## 🔄 Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm test (if you have tests)
```

## 📈 Monitoring

### Uptime Monitoring

Free services:
- [UptimeRobot](https://uptimerobot.com/)
- [StatusCake](https://www.statuscake.com/)
- [Pingdom](https://www.pingdom.com/)

Set up alerts for:
- Site downtime
- Slow response times
- SSL certificate expiration

## 🐛 Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Images Not Loading

- Check image paths start with `/`
- Verify files are in `/public` folder
- Check file names match exactly (case-sensitive)

### Environment Variables Not Working

- Ensure variables start with `NEXT_PUBLIC_` for client-side
- Redeploy after adding new variables
- Check spelling and casing

### Slow Performance

- Optimize images (use WebP format)
- Enable caching headers
- Use Next.js Image component
- Check for large bundle sizes

## 💰 Cost Estimates

| Platform | Free Tier | Paid Plans |
|----------|-----------|------------|
| Vercel | Unlimited sites | $20/month pro |
| Netlify | 100GB bandwidth/month | $19/month pro |
| AWS Amplify | 1000 build minutes/month | Pay as you go |
| DigitalOcean | N/A | $5/month |

## 🎯 Recommendations

**For most practitioners**: Use **Vercel**
- Easiest setup
- Best performance
- Free for small sites
- Automatic HTTPS and CDN

**For multiple sites**: Consider **Netlify**
- Similar to Vercel
- Good form handling
- Free tier includes 100 form submissions/month

**For full control**: Use **VPS** (DigitalOcean, Linode)
- More configuration required
- Better for custom needs
- Cheaper at scale

---

**Questions?** Check the main README or open an issue!

**Ready to launch?** Let's go! 🚀

