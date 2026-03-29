#!/bin/bash
# Deploy script para Hostinger
# Uso: ./deploy.sh

set -e  # Exit on error

echo "🚀 Starting Time to Choose Prime Deployment..."
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if .env exists
if [ ! -f .env ]; then
    echo -e "${RED}❌ .env file not found!${NC}"
    echo "Create .env with your production values"
    exit 1
fi

# Check if node_modules exists
if [ ! -d node_modules ]; then
    echo -e "${YELLOW}📦 Installing dependencies...${NC}"
    npm install
    echo -e "${GREEN}✅ Dependencies installed${NC}"
    echo ""
fi

# Build frontend
echo -e "${YELLOW}🔨 Building frontend...${NC}"
npm run build

if [ ! -d dist ]; then
    echo -e "${RED}❌ Build failed! dist folder not found${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Frontend built successfully${NC}"
echo ""

# Check .htaccess files
echo -e "${YELLOW}🔍 Checking .htaccess files...${NC}"

if ! grep -q "AddType application/javascript" dist/.htaccess; then
    echo -e "${RED}❌ dist/.htaccess missing MIME types!${NC}"
    exit 1
fi

echo -e "${GREEN}✅ .htaccess files configured${NC}"
echo ""

# Summary
echo -e "${GREEN}✅ Pre-deployment checks passed!${NC}"
echo ""
echo "📋 Next steps:"
echo "1. Upload 'dist/' folder to your Hostinger public_html/"
echo "2. Update .env on Hostinger server with production values"
echo "3. Hard refresh browser (Ctrl+Shift+R)"
echo "4. Check DevTools > Network for MIME type: application/javascript"
echo ""
echo "📖 For detailed instructions, see DEPLOYMENT.pt.md"
