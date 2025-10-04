# 🚀 Vercel Deployment Guide

## Automatické nasadenie (Odporúčané)

### 1. GitHub Integration
1. **Prejdite na [vercel.com](https://vercel.com)**
2. **Prihláste sa** pomocou GitHub účtu
3. **Import Project** → vyberte `youh4ck3dme/top10-nexify-save4web`
4. **Deploy** - Vercel automaticky:
   - Rozpozná Vite framework
   - Použije naše `vercel.json` nastavenia
   - Nasadí s PWA optimalizáciami

### 2. Automatické re-deploy
- **Každý push** do `master` branch → automatický re-deploy
- **Preview deployments** pre pull requesty
- **Production URL** dostanete po prvom deploy

## Manuálne nasadenie

### Predpoklady
```bash
npm install -g vercel
```

### Kroky
```bash
# 1. Build projekt
npm run build

# 2. Deploy na Vercel
vercel --prod

# Alebo použiť náš deployment script
./deploy.sh
vercel --prod
```

## Optimalizácie zahrnute

### ✅ Performance
- **Code splitting** - React vendor chunks
- **Tree shaking** - odstránenie nepoužitého kódu
- **Terser minification** - optimalizácia JS
- **CSS minification** - optimalizácia štýlov
- **Static assets caching** - 1 rok cache

### ✅ PWA Features  
- **Service Worker** - offline funkcionalita
- **Web App Manifest** - inštalovateľnosť
- **Cache strategies** - optimálne cachovanie
- **Icons & Screenshots** - app store ready

### ✅ Security Headers
- **X-Frame-Options** - DENY
- **X-Content-Type-Options** - nosniff  
- **Referrer-Policy** - origin-when-cross-origin
- **Permissions-Policy** - restricted permissions

### ✅ SEO & Meta
- **Open Graph** tags
- **Twitter Cards** 
- **Canonical URLs**
- **Structured data** ready

## Environment Variables

Pre produkčné nasadenie môžete nastaviť:

```bash
# Vercel Dashboard → Settings → Environment Variables
VITE_API_URL=https://api.yourdomain.com
VITE_GA_ID=G-XXXXXXXXXX
VITE_SENTRY_DSN=https://...
```

## Domain Setup

### Custom Domain
1. **Vercel Dashboard** → Project Settings → Domains
2. **Add Domain** → `yourdomain.com`  
3. **DNS Configuration** - Vercel poskytne inštrukcie
4. **SSL Certificate** - automaticky generovaný

### Subdomain
```bash
# Alternatíva: použiť subdomain
vercel --prod --alias pwa.yourdomain.com
```

## Monitoring & Analytics

### Built-in Vercel Analytics
```javascript
// Už integrované v projekte
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <>
      <YourApp />
      <Analytics />
    </>
  );
}
```

### Performance Monitoring
- **Web Vitals** - automaticky sledované
- **Real User Monitoring** - Vercel dashboardu
- **Error Tracking** - integration s Sentry

## Troubleshooting

### Častí problémy
```bash
# Build chyby
npm run build  # Testuj lokálne

# Dependencies issues  
rm -rf node_modules package-lock.json
npm install

# TypeScript errors
npx tsc --noEmit

# Cache issues na Vercel
vercel --prod --force
```

### Support Resources
- **Vercel Docs**: https://vercel.com/docs
- **Vite Docs**: https://vitejs.dev/guide/
- **PWA Guide**: https://web.dev/progressive-web-apps/

## Post-Deploy Checklist

### ✅ Functionality Test
- [ ] Všetky 3 sekcie sa načítajú
- [ ] Three.js animácie fungujú
- [ ] Scroll transitions sú smooth
- [ ] Responsive design na mobile

### ✅ PWA Test  
- [ ] Manifest.json dostupný
- [ ] Service Worker registrovaný
- [ ] "Add to Home Screen" prompt
- [ ] Offline funkcionalita

### ✅ Performance Test
- [ ] Lighthouse Score 90+
- [ ] Core Web Vitals Green  
- [ ] Fast 3G simulation OK
- [ ] Mobile pagespeed OK

### ✅ SEO Test
- [ ] Meta tags správne
- [ ] Open Graph preview
- [ ] Twitter Card preview  
- [ ] Search Console verification

---

## 🎯 Expected Results

Po úspešnom nasadení budete mať:

- **⚡ Blazing Fast** - Sub-1s loading
- **📱 PWA Ready** - Inštalovateľná aplikácia  
- **🔒 Secure** - HTTPS + security headers
- **🌍 Global CDN** - Worldwide delivery
- **📊 Analytics** - Built-in monitoring
- **🔄 Auto-deploys** - GitHub integration

**Production URL**: `https://your-project-name.vercel.app`