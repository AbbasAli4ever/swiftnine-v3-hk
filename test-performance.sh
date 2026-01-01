#!/bin/bash

echo "🚀 Starting Next.js in Production Mode..."
echo ""

# Build the project
echo "📦 Building project..."
npm run build

echo ""
echo "✅ Build complete!"
echo ""
echo "🌐 Starting production server on http://localhost:3000"
echo ""
echo "📊 Test your site with:"
echo "   - PageSpeed Insights: https://pagespeed.web.dev/"
echo "   - WebPageTest: https://www.webpagetest.org/"
echo "   - Chrome DevTools Lighthouse (F12 > Lighthouse tab)"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the server
npm run start
