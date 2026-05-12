# Quick Reference Card

## 🚀 Quick Start

```bash
# Install
npm install

# Development
npm run dev

# Build
npm run build

# Preview
npm run preview
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/config/seoConfig.js` | SEO configuration |
| `src/components/SEO.jsx` | SEO component |
| `src/components/LazyImage.jsx` | Lazy loading |
| `public/robots.txt` | Crawling rules |
| `public/sitemap.xml` | XML sitemap |
| `public/.htaccess` | Apache config |
| `netlify.toml` | Netlify config |
| `vercel.json` | Vercel config |
| `vite.config.js` | Build config |

---

## 🔧 Common Tasks

### Update Site Info
Edit `src/config/seoConfig.js`:
```javascript
site: {
  name: 'Your Name',
  url: 'https://yourdomain.com',
  phone: '+1234567890',
  email: 'info@yourdomain.com',
}
```

### Add SEO to Page
```jsx
import SEO from './components/SEO';

<SEO
  title="Page Title"
  description="Page description"
  keywords="keyword1, keyword2"
  schemaType="organization"
/>
```

### Use Lazy Image
```jsx
import LazyImage from './components/LazyImage';

<LazyImage
  src={image}
  alt="Descriptive alt text"
  className="w-full h-auto"
/>
```

### Update Sitemap
Edit `public/sitemap.xml` and add new URLs:
```xml
<url>
  <loc>https://yourdomain.com/page</loc>
  <lastmod>2026-05-11</lastmod>
  <changefreq>weekly</changefreq>
  <priority>0.8</priority>
</url>
```

---

## 🌐 Deployment

### Netlify
1. Push to GitHub
2. Connect to Netlify
3. Auto-deploys on push

### Vercel
1. Push to GitHub
2. Import in Vercel
3. Auto-deploys on push

### Traditional Hosting
1. Run `npm run build`
2. Upload `dist/` to server
3. Upload `public/.htaccess`
4. Upload `public/robots.txt`
5. Upload `public/sitemap.xml`

---

## 📊 SEO Checklist

- [ ] Meta titles (50-60 chars)
- [ ] Meta descriptions (150-160 chars)
- [ ] Image alt text
- [ ] Heading hierarchy (H1, H2, H3)
- [ ] Internal links
- [ ] Mobile responsive
- [ ] Page speed < 3s
- [ ] HTTPS enabled
- [ ] Sitemap submitted
- [ ] Google Search Console verified

---

## 🔍 Testing Tools

| Tool | URL |
|------|-----|
| PageSpeed Insights | https://pagespeed.web.dev/ |
| Search Console | https://search.google.com/search-console |
| Analytics | https://analytics.google.com |
| Schema Validator | https://validator.schema.org/ |
| Mobile Test | https://search.google.com/test/mobile-friendly |
| GTmetrix | https://gtmetrix.com/ |

---

## 📱 Mobile Optimization

- ✅ Responsive design
- ✅ Touch-friendly buttons (48x48px min)
- ✅ Mobile viewport configured
- ✅ Fast loading (< 3s)
- ✅ No horizontal scroll

---

## 🔐 Security

- ✅ HTTPS enabled
- ✅ Security headers configured
- ✅ No sensitive data in code
- ✅ Robots.txt blocks sensitive paths
- ✅ SSL certificate valid

---

## 📈 Performance

- ✅ Code splitting
- ✅ Image lazy loading
- ✅ GZIP compression
- ✅ Browser caching
- ✅ Minified assets

---

## 🎯 SEO Best Practices

1. **Content**: Write quality, unique content
2. **Keywords**: Use naturally in content
3. **Links**: Build internal and external links
4. **Mobile**: Ensure mobile responsive
5. **Speed**: Optimize page load time
6. **Schema**: Add structured data
7. **Social**: Optimize for sharing
8. **Local**: Target local keywords

---

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| Pages not indexed | Submit to GSC, check robots.txt |
| Poor mobile performance | Optimize images, reduce JS |
| Low rankings | Improve content, build backlinks |
| 404 errors | Fix broken links, set redirects |
| Slow loading | Enable compression, lazy load images |

---

## 📞 Support

- **Google Search Central**: https://developers.google.com/search
- **Vite Docs**: https://vitejs.dev/
- **React Docs**: https://react.dev/
- **Schema.org**: https://schema.org/

---

## 📋 Files to Update

When deploying:
1. Update domain in `src/config/seoConfig.js`
2. Update domain in `netlify.toml` (if using Netlify)
3. Update domain in `vercel.json` (if using Vercel)
4. Update domain in `public/sitemap.xml`
5. Update domain in `public/robots.txt`
6. Add Google Analytics tracking code

---

## ✅ Pre-Launch Checklist

- [ ] `npm run build` succeeds
- [ ] `npm run preview` works
- [ ] All links work
- [ ] Mobile responsive
- [ ] Images load
- [ ] Contact form works
- [ ] No console errors
- [ ] HTTPS works
- [ ] Meta tags correct
- [ ] Sitemap valid
- [ ] Robots.txt accessible
- [ ] Schema markup valid

---

**Last Updated**: May 11, 2026
**Status**: Ready to Deploy ✅
