# Security Best Practices

## Is it Safe to Expose Supabase Credentials in Frontend?

**Short Answer**: Yes, for the **anon key** - it's designed to be public. But **NO** for the service role key!

## Understanding Supabase Security Model

### 1. **Supabase Anon Key (Public Key)** ✅ Safe to Expose

The `VITE_SUPABASE_ANON_KEY` you're using in your frontend is the **anonymous/public key**. This is:

- ✅ **Designed to be exposed** in frontend JavaScript
- ✅ **Safe to commit** to public repositories (though we don't recommend it)
- ✅ **Meant to be visible** in browser DevTools

**Why is this safe?**

Supabase's security doesn't rely on hiding this key. Instead, it relies on:

#### Row Level Security (RLS) Policies

All your tables should have **Row Level Security (RLS)** enabled with proper policies. Even if someone has your anon key, they can ONLY:

- Access data that RLS policies explicitly allow
- Perform operations that RLS policies permit
- Authenticate as a real user (not bypass authentication)

**Example RLS Policy**:
```sql
-- Users can only see their own parties
CREATE POLICY "Users can view own parties"
ON parties
FOR SELECT
USING (auth.uid() = user_id);

-- Users can only create parties for themselves
CREATE POLICY "Users can create own parties"
ON parties
FOR INSERT
WITH CHECK (auth.uid() = user_id);
```

### 2. **Supabase Service Role Key** ❌ NEVER Expose

The **service role key** (different from anon key):

- ❌ **NEVER use in frontend**
- ❌ **Bypasses all RLS policies**
- ❌ **Has full database access**
- ✅ **Only use in backend/server code**

## Google Maps API Key Security

Your `VITE_GOOGLE_MAPS_API_KEY` is also exposed in the frontend, which is normal for Google Maps. However, you MUST protect it:

### Required Protections:

1. **Application Restrictions** (Choose one):
   ```
   HTTP referrers (websites)
   - http://localhost:* (for development)
   - https://yourdomain.com/* (for production)
   ```

2. **API Restrictions**:
   Only enable the APIs you need:
   - Maps JavaScript API
   - Places API
   - Geocoding API

3. **Set Usage Quotas**:
   - Set daily quotas to prevent billing surprises
   - Enable billing alerts

### How to Configure (Google Cloud Console):

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to: **APIs & Services** → **Credentials**
3. Find your API key → Click **Edit**
4. Under **Application restrictions**:
   - Select "HTTP referrers (websites)"
   - Add your domains
5. Under **API restrictions**:
   - Select "Restrict key"
   - Choose only the APIs you need
6. Click **Save**

## Current Setup Security Checklist

- [x] Using Supabase **anon key** (not service role)
- [x] `.env` and `.env.local` in `.gitignore`
- [x] RLS policies enabled on all tables (verify in Supabase dashboard)
- [ ] **TODO**: Restrict Google Maps API key to your domains
- [ ] **TODO**: Enable API quotas and billing alerts
- [ ] **TODO**: Review and test all RLS policies

## Verifying Your Supabase Security

### Check if RLS is Enabled:

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Go to **Database** → **Tables**
4. For each table, verify:
   - RLS is **enabled** (green checkmark)
   - Policies are configured appropriately

### Test Your RLS Policies:

Try these in your browser console (when logged out):

```javascript
// This should FAIL (401 Unauthorized) if RLS is working
const { data, error } = await supabase
  .from('parties')
  .select('*');

console.log('Error (expected):', error);
```

## Environment Variables Best Practices

### ✅ DO:
- Keep `.env` and `.env.local` in `.gitignore`
- Use `.env.example` for documentation
- Use `VITE_` prefix for frontend variables in Vite
- Different keys for development and production

### ❌ DON'T:
- Don't commit actual `.env` files to Git
- Don't use service role key in frontend
- Don't share your `.env` files via email/Slack
- Don't hardcode keys in your code

## Production Deployment Checklist

When deploying to production:

1. **Supabase**:
   - [ ] RLS enabled on ALL tables
   - [ ] Policies tested and working
   - [ ] Use production Supabase project
   - [ ] Email confirmations enabled
   - [ ] Rate limiting configured

2. **Google Maps**:
   - [ ] API key restricted to production domain
   - [ ] Usage quotas set
   - [ ] Billing alerts configured
   - [ ] Only required APIs enabled

3. **General**:
   - [ ] HTTPS enabled on your domain
   - [ ] CORS configured properly
   - [ ] Environment variables set in hosting platform
   - [ ] Regular security audits

## Additional Security Measures

### Rate Limiting

Consider implementing rate limiting for:
- Authentication attempts
- API calls
- Form submissions

### Content Security Policy (CSP)

Add CSP headers to prevent XSS attacks:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' https://maps.googleapis.com; 
               style-src 'self' 'unsafe-inline';">
```

### Regular Security Updates

- Keep dependencies updated: `npm audit`
- Monitor for security advisories
- Regular code reviews

## Summary

**✅ Your current setup is SAFE** as long as:
1. You're using the **anon key** (not service role)
2. **RLS policies** are properly configured
3. **Google Maps API** is restricted to your domains

The real security comes from **Row Level Security**, not from hiding keys. However, restricting your Google Maps API key to specific domains is still important to prevent unauthorized usage and unexpected bills.

## Resources

- [Supabase Security Best Practices](https://supabase.com/docs/guides/auth/row-level-security)
- [Google Maps API Security](https://developers.google.com/maps/api-security-best-practices)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
