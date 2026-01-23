# Production Deployment Guide

## Quick Start
1. Push to GitHub: `git push origin main`
2. Enable GitHub Pages in repository settings
3. Your site will be live at: `https://[username].github.io/portfolio`

## Manual Deployment Steps

### 1. Local Testing
```bash
# Start development server
node dev-server.js

# Validate HTML
npx html-validate *.html public/*.html

# Test accessibility
npx pa11y http://localhost:3000

# Performance test
npx lighthouse http://localhost:3000 --view