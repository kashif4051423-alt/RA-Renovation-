#!/bin/bash

# Clean build script to fix the framer-motion import error

echo "🔧 Fixing build error..."

# Remove cache files
rm -rf node_modules/.vite
rm -rf .vite
rm -rf dist

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
npm install

# Start dev server
npm run dev

echo "✅ Build fixed! Dev server starting..."
