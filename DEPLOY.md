# 🚀 Deployment Guide

## Quick Deploy to Vercel (Recommended)

### Option 1: Vercel CLI (Fastest)
```bash
npm install -g vercel
vercel --prod
```

### Option 2: Vercel Dashboard
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import from GitHub: `Owenoz/VILLAGE-CONNECT`
3. Click **Deploy**
4. Done! Your app is live 🎉

---

## Alternative Platforms

### Netlify
```bash
# Build first
npm run build

# Deploy
npx netlify deploy --prod --dir=dist
```

Or drag & drop the `dist` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages
```bash
npm run build
npx gh-pages -d dist
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

---

## ✅ Post-Deployment Checklist

After deployment, test:

1. **PWA Installation** 
   - Open in Chrome/Safari
   - Look for install prompt
   - Install and test standalone mode

2. **Offline Mode**
   - Load the site
   - Turn off internet
   - Navigate between pages (should work!)

3. **All Features**
   - Social Feed
   - Emergency Services
   - Marketplace
   - Boda-Boda Booking
   - Jobs Board
   - Services Directory
   - Community Polls

4. **Mobile Responsiveness**
   - Test on actual phone
   - Try different screen sizes
   - Check touch interactions

---

## 🔧 Build Configuration

The app is built with:
- **React** 18
- **Vite** 5
- **Vite PWA Plugin** (auto service worker)
- **Build size**: ~177KB (gzipped: 56KB)

---

## 🌐 Custom Domain

### Vercel
```bash
vercel domains add villageconnect.ug
# Follow instructions to point DNS
```

### Netlify
1. Go to Site Settings > Domain Management
2. Add custom domain
3. Configure DNS

---

## 📱 Progressive Web App Features

✅ **Offline Support** - Service Worker caching  
✅ **Install Prompt** - Add to Home Screen  
✅ **Fast Loading** - Optimized bundle  
✅ **Responsive** - Mobile-first design  
✅ **Secure** - HTTPS required  
✅ **SEO Friendly** - Proper meta tags  

---

## 🆘 Troubleshooting

### PWA not installing?
- Must be served over HTTPS
- Check manifest.webmanifest is loading
- Verify service worker registration

### Build fails?
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Offline mode not working?
- Clear browser cache
- Reload page twice
- Check DevTools > Application > Service Workers

---

**Need help?** Open an issue on GitHub!
