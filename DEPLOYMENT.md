# Deployment Guide

## Fixing Email Confirmation URLs

### Problem
Email confirmation links are pointing to `localhost:3000` instead of your production domain.

### Solution

This is configured in your **Supabase Dashboard**, not in code:

#### 1. Update Site URL

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Navigate to **Authentication** → **URL Configuration**
4. Update **Site URL** to your production domain:
   ```
   https://yourdomain.com
   ```

#### 2. Configure Redirect URLs

In the same **URL Configuration** section:

1. Add your production domain to **Redirect URLs**:
   ```
   https://yourdomain.com/**
   ```

2. For development, also keep:
   ```
   http://localhost:5173/**
   http://localhost:3000/**
   ```

3. Click **Save**

#### 3. Email Templates (Optional)

If you want to customize the email template:

1. Go to **Authentication** → **Email Templates**
2. Click **Confirm signup**
3. Update the confirmation link if needed
4. The default template uses: `{{ .ConfirmationURL }}`

### Environment-Specific Configuration

**Development:**
- Site URL: `http://localhost:5173`
- Redirect URLs: `http://localhost:5173/**`

**Production:**
- Site URL: `https://yourdomain.com`
- Redirect URLs: `https://yourdomain.com/**`

### Important Notes

⚠️ **Common Issues:**

1. **Protocol Matters**: Use `https://` for production, `http://` for localhost
2. **No Trailing Slash**: Use `https://yourdomain.com` not `https://yourdomain.com/`
3. **Wildcard**: Use `/**` to allow all routes under your domain
4. **DNS**: Make sure your domain DNS is properly configured and pointing to your hosting

## Full Production Deployment Checklist

### 1. Supabase Configuration

- [ ] Update Site URL to production domain
- [ ] Add production domain to Redirect URLs
- [ ] Enable email confirmations (if needed)
- [ ] Review RLS policies
- [ ] Set up custom SMTP (optional, for better deliverability)

### 2. Environment Variables

Set these on your hosting platform (Vercel, Netlify, etc.):

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_GOOGLE_MAPS_API_KEY=your-google-maps-key
```

⚠️ **Never commit `.env` files to Git**

### 3. Google Maps API

Restrict your API key to your production domain:

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Navigate to **APIs & Services** → **Credentials**
3. Edit your API key
4. Under **Application restrictions**:
   - Select "HTTP referrers (websites)"
   - Add: `https://yourdomain.com/*`
5. Click **Save**

### 4. Build and Deploy

#### Using Vercel

```bash
# Install Vercel CLI (if not already)
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

**Vercel Configuration:**
1. Connect your Git repository
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

#### Using Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

**Netlify Configuration:**
1. Connect your Git repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Set environment variables in Netlify dashboard

#### Manual Build

```bash
# Build the app
npm run build

# The dist/ folder contains your production files
# Upload to your hosting provider
```

### 5. Custom Domain Setup

#### Vercel
1. Go to your project → **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions

#### Netlify
1. Go to **Domain settings** → **Custom domains**
2. Add your custom domain
3. Configure DNS or use Netlify DNS

### 6. Post-Deployment Testing

- [ ] Test email confirmation flow
- [ ] Test Google OAuth (if using)
- [ ] Test location picker with Google Maps
- [ ] Create a test party
- [ ] Add guests, tasks, and budget items
- [ ] Verify all CRUD operations work
- [ ] Test on different devices/browsers
- [ ] Check console for errors

### 7. Monitoring and Analytics

Consider adding:
- Error tracking (e.g., Sentry)
- Analytics (e.g., Google Analytics, Plausible)
- Performance monitoring (e.g., Web Vitals)

## Environment Variables Reference

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | `https://abc123.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | `eyJ...` |
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps API key | `AIza...` |

### Setting Variables

**Local Development:**
```bash
# .env file (don't commit!)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_GOOGLE_MAPS_API_KEY=your-google-maps-key
```

**Vercel:**
```bash
# Via CLI
vercel env add VITE_SUPABASE_URL
# Or via Vercel Dashboard → Settings → Environment Variables
```

**Netlify:**
```bash
# Via CLI
netlify env:set VITE_SUPABASE_URL "https://your-project.supabase.co"
# Or via Netlify Dashboard → Site settings → Environment variables
```

## Troubleshooting

### Email Links Still Wrong

1. **Clear Supabase cache**: Wait 5-10 minutes after changing settings
2. **Check email template**: Verify `{{ .ConfirmationURL }}` is in the template
3. **Verify Site URL**: Must match exactly (no trailing slash)
4. **Test in incognito**: Clear browser cache

### OAuth Not Working

1. Update OAuth provider callback URLs to production domain
2. For Google OAuth:
   - Add production domain to authorized JavaScript origins
   - Add `https://yourdomain.com` to authorized redirect URIs

### 404 Errors on Direct URL Access (CRITICAL FIX) ⚠️

**Problem**: Getting 404 errors when typing `/dashboard`, `/login`, or any route directly in the browser.

**Cause**: Single Page Applications (SPAs) handle routing client-side. When you access a route directly, the server looks for a physical file at that path and returns 404.

**Solution**: Configure your server to redirect all routes to `index.html`.

#### Vercel (Recommended - Already Configured)

A `vercel.json` file has been created in your project root:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

**After deploying**, this will automatically work. No additional configuration needed!

#### Netlify

A `public/_redirects` file has been created:

```
/*    /index.html   200
```

This will work automatically when you deploy to Netlify.

#### Other Hosting Providers

**Apache** (`.htaccess`):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx** (`nginx.conf`):
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

**After fixing**, test by:
1. Deploy your changes
2. Navigate to `https://yourdomain.com/dashboard` directly
3. It should show your dashboard (not 404)


### CORS Errors

Check Supabase CORS settings and ensure your production domain is allowed.

## Performance Optimization

### Production Build

```bash
npm run build
```

This creates an optimized production build with:
- Minified code
- Tree-shaking (removes unused code)
- Asset optimization
- Source maps (for debugging)

### Additional Optimizations

1. **Enable Gzip/Brotli compression** on your host
2. **Use CDN** for static assets
3. **Lazy load routes** (already implemented with React Router)
4. **Optimize images** before deploying
5. **Enable caching headers**

## Security Checklist

- [ ] HTTPS enabled (SSL certificate)
- [ ] Environment variables set correctly
- [ ] Google Maps API restricted to domain
- [ ] Supabase RLS policies tested
- [ ] CORS configured properly
- [ ] No sensitive data in client-side code
- [ ] Content Security Policy headers (optional)
- [ ] Rate limiting enabled (Supabase provides this)

## Rollback Strategy

If something goes wrong:

1. **Vercel/Netlify**: Revert to previous deployment via dashboard
2. **Manual**: Keep previous `dist/` folder as backup
3. **Database**: Supabase has automatic backups (check your plan)

## Getting Help

- [Supabase Docs](https://supabase.com/docs)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)
- [React Router Deployment](https://reactrouter.com/en/main/guides/deployment)
