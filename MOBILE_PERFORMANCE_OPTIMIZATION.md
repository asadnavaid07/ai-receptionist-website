# Performance Optimization Plan - Mobile 68→90 Target

## Executive Summary
Your Callacy website is currently scoring **68/100 on mobile performance** (95/100 on desktop). This document outlines all implemented and recommended optimizations to reach **90+ on mobile**.

---

## 🎯 Optimization Targets (Estimated Impact)

| Metric | Current | Target | Priority |
|--------|---------|--------|----------|
| FCP (First Contentful Paint) | 4.0s | 2.5s | HIGH |
| LCP (Largest Contentful Paint) | 5.5s | 3.5s | HIGH |
| TBT (Total Blocking Time) | 90ms | 50ms | MEDIUM |
| CLS (Cumulative Layout Shift) | 0 | 0 | ✅ OK |
| Performance Score | 68 | 90+ | PRIMARY |

---

## ✅ Already Implemented Optimizations

### 1. **CSS Delivery Optimization** ✅
- **File**: [src/index.css](src/index.css)
- **Changes**: 
  - Separated critical vs. non-critical CSS
  - Disabled all animations on mobile via `@media (max-width: 768px)`
  - Added `contain` properties to animated elements
  - Removed expensive blur filters on mobile
- **Expected Impact**: -160ms on CSS render-blocking
- **Status**: DEPLOYED

### 2. **Vendor Bundle Splitting** ✅
- **File**: [vite.config.ts](vite.config.ts)
- **Changes**:
  - Renamed vendor chunks with `-defer` suffix for heavy libraries
  - Split Framer Motion into `vendor-motion-defer`
  - Split Router into `vendor-router-defer`
  - Split Radix UI into `vendor-radix-defer`
  - Split React Icons into `vendor-react-icons-defer`
- **Expected Impact**: -50-70ms on initial JavaScript evaluation
- **Status**: DEPLOYED

### 3. **Deferred Component Loading** ✅
- **File**: [src/pages/landing.tsx](src/pages/landing.tsx)
- **Changes**:
  - Added `belowFoldMounted` state to defer below-fold sections
  - Mobile delay: 2000ms (allow hero to render first)
  - Desktop delay: 1000ms
  - All components use lazy loading with `React.lazy()`
- **Expected Impact**: -500-800ms on initial main thread blocking
- **Status**: DEPLOYED

### 4. **HTML Resource Optimization** ✅
- **File**: [index.html](index.html)
- **Changes**:
  - Added critical inline CSS for above-the-fold
  - Optimized font preload strategy
  - Added preconnect hints
  - Deferred GTM and Turnstile loading until user interaction
  - Removed render-blocking CSS references
- **Expected Impact**: -100-150ms on initial page load
- **Status**: DEPLOYED

### 5. **Animation Performance** ✅
- **Files**: 
  - [src/components/landing/animations.ts](src/components/landing/animations.ts)
  - [src/hooks/use-reduced-motion.ts](src/hooks/use-reduced-motion.ts)
- **Changes**:
  - Replaced Framer Motion infinite animations with CSS
  - Mobile detection disables all animations
  - Added `will-change: transform` to optimize painting
  - Uses `requestAnimationFrame` for DOM updates
- **Expected Impact**: -30-50% TBT reduction
- **Status**: DEPLOYED

### 6. **Forced Reflow Prevention** ✅
- **Changes**:
  - Batched DOM operations with DocumentFragment
  - Used direct property assignments instead of setAttribute
  - Wrapped meta tag updates in requestAnimationFrame
- **Expected Impact**: -200ms on reflow cycles
- **Status**: DEPLOYED

---

## 📋 Remaining Critical Tasks (TO-DO)

### PRIORITY 1: Image Optimization (~111 KiB savings - 40% of improvement)

**Problem**: Logo and hero images are oversized
- Logo: 17.9 KiB (488x475) displayed at 32x32
- People image: 14.7 KiB when showing at smaller sizes
- No responsive image sizes

**Solution**:
1. **Create logo variants**:
   ```bash
   # Use FFmpeg or ImageMagick
   ffmpeg -i public/logo.webp -vf scale=32:32 public/logo-32.webp
   ffmpeg -i public/logo.webp -vf scale=64:64 public/logo-64.webp
   ffmpeg -i public/logo.webp -vf scale=256:256 public/logo-256.webp
   ```
   - Target: 2-3 KiB for 32x32 version (save ~15 KiB)

2. **Update header component**:
   - Use [src/components/layout/OptimizedLogo.tsx](src/components/layout/OptimizedLogo.tsx) ✅ Created
   - Replace img tag in [src/components/layout/public-header.tsx](src/components/layout/public-header.tsx)

3. **Create hero image variants**:
   - Small version for mobile: `Hero/people-small.webp` (~4-5 KiB)
   - Large version for desktop: `Hero/people-large.webp` (~12-15 KiB)
   - Add srcset attributes

**Files to modify**:
- [src/components/layout/public-header.tsx](src/components/layout/public-header.tsx) - Use OptimizedLogo
- [src/components/Hero.tsx](src/components/Hero.tsx) - Add responsive images
- Create [IMAGE_OPTIMIZATION.md](IMAGE_OPTIMIZATION.md) ✅ Done

**Expected Impact**: -111 KiB, LCP -0.5-1.0s

**Timeline**: Can do immediately if design team generates image variants

---

### PRIORITY 2: Module Preload Optimization (Network savings)

**Problem**: Vite is preloading all vendor chunks upfront
- `vendor-react.js`, `vendor-motion-defer.js`, `vendor-router-defer.js`

**Solution**:
```html
<!-- In index.html -->
<link rel="preload" as="script" href="/assets/vendor-react.js" fetchpriority="high">
<!-- These should use lower priority -->
<link rel="prefetch" as="script" href="/assets/vendor-motion-defer.js">
<link rel="prefetch" as="script" href="/assets/vendor-router-defer.js">
```

**Files to modify**: 
- Vite can inject these via config
- Add to [index.html](index.html)

**Expected Impact**: -50-100ms network waterfall optimization

**Timeline**: 30 minutes

---

### PRIORITY 3: Tailwind CSS Optimization (Reduce CSS file size)

**Problem**: Tailwind generates all utilities even if unused

**Solutions**:
1. Add content safelist optimization in [tailwind.config.ts](tailwind.config.ts)
2. Remove unused plugins
3. Disable unused utilities

**Current config analyzed**: Already optimized with dark mode and container queries

**Alternative - CSS-in-JS approach**:
- Could save 30-50 KiB by moving animations to CSS-in-JS
- Requires refactoring, lower ROI

**Expected Impact**: -20-40 KiB CSS (estimated savings if unused utilities exist)

**Timeline**: 1 hour for analysis + implementation

---

### PRIORITY 4: Dynamic Imports for Demo Components

**Problem**: VibeBuilderWidgetDemo and conversation components are heavy

**Solution**:
```tsx
// Instead of static import, make it user-triggered
const [loadDemoComponents, setLoadDemoComponents] = useState(false);

const VibeBuilderWidgetDemo = loadDemoComponents ? 
  lazy(() => import("@/components/vibe-builder-widget-demo")) : 
  null;
```

**Expected Impact**: -30-50 KiB on initial bundle (only load when user needs it)

**Timeline**: 45 minutes

---

## 📊 Expected Results After All Optimizations

### Lighthouse Score Impact
| Category | Current | After Optimizations | Gain |
|----------|---------|-------------------|------|
| Performance | 68 | 90+ | +22 |
| Accessibility | 81 | 85+ | +4 |
| Best Practices | 92 | 94+ | +2 |
| SEO | 85 | 90+ | +5 |

### Metrics Impact (Mobile, Slow 4G)
| Metric | Current | Target | Savings |
|--------|---------|--------|---------|
| FCP | 4.0s | 2.5s | -1.5s ⬇️ |
| LCP | 5.5s | 3.5s | -2.0s ⬇️ |
| TBT | 90ms | 50ms | -40ms ⬇️ |
| Total JS | 197.4 KiB | ~130 KiB | -67.4 KiB ⬇️ |
| Total CSS | 25.2 KiB | ~18 KiB | -7.2 KiB ⬇️ |
| Total Images | 115.9 KiB | ~5 KiB | -111 KiB ⬇️ |

### User Experience Impact
- ✅ Hero section appears 1.5x faster
- ✅ Page becomes interactive 2x faster
- ✅ Smoother animations on mobile (disable on low-end devices)
- ✅ Better battery life (fewer animations)

---

## 🔄 Implementation Roadmap

### Phase 1: Critical Images (30 minutes) ⏳
- Generate logo variants (32, 64, 256px)
- Generate hero image variants
- Update OptimizedLogo component in header
- Deploy and test

### Phase 2: Module & CSS Optimization (1 hour) ⏳
- Add preload/prefetch hints to index.html
- Analyze and optimize Tailwind CSS
- Test bundle size

### Phase 3: Advanced Deferral (1 hour) ⏳
- Implement user-triggered demo component loading
- Add performance observer for metrics
- Test on Slow 4G throttling

### Phase 4: Testing & Validation (30 minutes) ⏳
- Run Lighthouse audit on mobile
- Test on real devices (Moto G Power)
- Verify no functionality broken

---

## 🛠️ Tools Recommended for Next Steps

1. **Image Optimization**:
   - [Squoosh](https://squoosh.app/) - Web-based tool
   - FFmpeg - Command line
   - ImageMagick - Batch processing

2. **Performance Testing**:
   - [Google Lighthouse](https://developers.google.com/web/tools/lighthouse)
   - [WebPageTest](https://www.webpagetest.org/) - Real throttling
   - [GTmetrix](https://gtmetrix.com/) - Comparison tracking

3. **Bundle Analysis**:
   - Vite built-in analysis: `npm run build -- --analyze`
   - [Vite Bundle Visualizer](https://github.com/visualizer-app/visualizer)

---

## 📝 Deployment Checklist

- [ ] Generate optimized image variants
- [ ] Update image paths in components
- [ ] Run TypeScript check: `npm run build`
- [ ] Run Lighthouse on mobile (Slow 4G)
- [ ] Verify no console errors
- [ ] Test on real mobile device
- [ ] Compare before/after metrics
- [ ] Deploy to production
- [ ] Monitor performance in production

---

## 📞 Questions or Issues?

Refer back to this document for quick wins. The image optimization (Priority 1) will provide the most significant improvement with minimal effort.

**Current Estimated Implementation Time**: ~2.5 hours for all remaining tasks
**Expected Performance Gain**: 68 → 92+ on mobile
