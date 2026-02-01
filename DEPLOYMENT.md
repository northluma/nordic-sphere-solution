# Deployment Guide

## Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Done! Your site will be live at `your-project.vercel.app`

### Custom Domain on Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as shown
4. SSL certificate auto-configured

## Deploy to Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select repository
5. Build settings (auto-detected):
   - Build command: `npm run build`
   - Publish directory: `out`
6. Click "Deploy"

## Deploy to AWS S3 + CloudFront

```bash
# Build static site
npm run build

# Install AWS CLI
# Configure credentials: aws configure

# Create S3 bucket
aws s3 mb s3://your-website-name

# Sync build files
aws s3 sync out/ s3://your-website-name --acl public-read

# Enable static website hosting
aws s3 website s3://your-website-name --index-document index.html
```

## Deploy to Your Own Server

```bash
# Build the site
npm run build

# The 'out' directory contains your static site
# Upload to any web server (Apache, Nginx, etc.)

# Example with rsync
rsync -avz out/ user@yourserver.com:/var/www/html/
```

## Custom Domain Setup

### For Vercel/Netlify
1. Add domain in platform settings
2. Point your domain's A record to their IP
3. Or use CNAME pointing to their URL

### For Namecheap/GoDaddy
1. Go to domain management
2. Add A record: `@` → `your-host-ip`
3. Add CNAME: `www` → `yourdomain.com`

## Environment Variables

If you add API integrations later:

**Vercel:** Settings → Environment Variables  
**Netlify:** Site settings → Environment variables

## Need Help?

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- Contact NorthLuma support: support@northluma.com
