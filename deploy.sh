#!/bin/bash

# 🚀 Vercel Deployment Script pre PWA Showcase
# Automatické nasadenie s optimalizáciami

echo "🔧 Preparing Vercel deployment..."

# Kontrola Node.js verzie
echo "📦 Checking Node.js version..."
node --version

# Inštalácia závislostí
echo "⬇️  Installing dependencies..."
npm ci --production=false

# TypeScript type checking
echo "🔍 Running TypeScript check..."
npx tsc --noEmit

# Linting (optional)
echo "🧹 Running linter..."
npm run lint 2>/dev/null || echo "⚠️  Linter not configured, skipping..."

# Build optimalizácia
echo "🏗️  Building for production..."
npm run build

# Validácia build výstupu
echo "✅ Validating build output..."
if [ -d "dist" ]; then
    echo "✅ Build successful - dist/ directory exists"
    ls -la dist/
else
    echo "❌ Build failed - dist/ directory not found"
    exit 1
fi

# Kontrola PWA manifestu
if [ -f "dist/manifest.webmanifest" ] || [ -f "dist/site.webmanifest" ]; then
    echo "✅ PWA manifest found"
else
    echo "⚠️  PWA manifest not found"
fi

# Kontrola service worker
if [ -f "dist/sw.js" ] || [ -f "dist/service-worker.js" ]; then
    echo "✅ Service Worker found"
else
    echo "⚠️  Service Worker not found"
fi

echo "🎉 Build ready for Vercel deployment!"
echo "📋 Next steps:"
echo "   1. Run: vercel --prod"
echo "   2. Or push to GitHub for auto-deployment"
echo "   3. Visit your deployed site"