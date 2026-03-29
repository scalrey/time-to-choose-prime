#!/bin/bash
# GitHub Webhook - Deploy triggered from GitHub
# Place in: /home/seu_usuario/public_html/webhook-deploy.sh
# Give execute: chmod +x webhook-deploy.sh

set -e

PROJECT_ROOT=$(pwd)
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
LOG_FILE="/tmp/deploy-$TIMESTAMP.log"

echo "[$TIMESTAMP] Starting deployment..." >> "$LOG_FILE"

# Function para log
log() {
    echo "[$TIMESTAMP] $1" >> "$LOG_FILE"
    echo "[$TIMESTAMP] $1"
}

# 1. Pull latest code
log "📥 Pulling latest code from GitHub..."
if git pull origin main 1>> "$LOG_FILE" 2>&1; then
    log "✅ Git pull successful"
else
    log "❌ Git pull failed"
    exit 1
fi

# 2. Install dependencies
log "📦 Installing dependencies..."
if npm ci 1>> "$LOG_FILE" 2>&1; then
    log "✅ Dependencies installed"
else
    log "❌ npm install failed"
    exit 1
fi

# 3. Build frontend
log "🔨 Building frontend..."
if npm run build 1>> "$LOG_FILE" 2>&1; then
    log "✅ Build successful"
else
    log "❌ Build failed"
    cat "$LOG_FILE"
    exit 1
fi

# 4. Verify dist
log "🔍 Verifying dist folder..."
if [ -d "dist" ] && [ -f "dist/index.html" ]; then
    ASSET_COUNT=$(find dist/assets -name "*.js" 2>/dev/null | wc -l)
    log "✅ dist/ verified - $ASSET_COUNT JS files"
else
    log "❌ dist/ folder missing or incomplete"
    exit 1
fi

# 5. Fix permissions
log "🔐 Fixing permissions..."
chmod 644 dist/.htaccess 2>/dev/null || true
find dist -type f -exec chmod 644 {} \; 2>/dev/null || true
find dist -type d -exec chmod 755 {} \; 2>/dev/null || true
log "✅ Permissions fixed"

# 6. Clear cache (optional)
log "🧹 Cleaning up..."
rm -f "$LOG_FILE"

log "✅ DEPLOYMENT COMPLETE!"
log "🌐 Site updated: https://timetochoose.messehuambo.com"

# Optional: Send notification
# curl -X POST https://hooks.slack.com/... -d "Deployment successful"

exit 0
