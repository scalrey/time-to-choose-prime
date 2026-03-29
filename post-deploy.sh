#!/bin/bash
# Post-deployment hook para Hostinger
# Este script roda AUTOMATICAMENTE após git clone
# Coloque em: /backend/post-deploy.sh ou /post-deploy.sh

set -e

echo "================================================"
echo "🚀 TIME TO CHOOSE PRIME - POST-DEPLOY SCRIPT"
echo "================================================"
echo ""

# Cores para output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Logging
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 1. Detectar Node.js
echo "1️⃣  Verificando Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    log_info "Node.js encontrado: $NODE_VERSION"
else
    log_error "Node.js NÃO INSTALADO!"
    echo "Contacte Hostinger para instalar Node.js 18+"
    exit 1
fi

# 2. Instalar dependências frontend
echo ""
echo "2️⃣  Instalando dependências do frontend..."
if [ -f "package.json" ]; then
    log_info "package.json encontrado"
    
    # Usar npm ou yarn ou bun
    if [ -f "bun.lockb" ]; then
        log_info "Detectado bun - instalando com bun..."
        bun install || npm install
    elif [ -f "yarn.lock" ]; then
        log_info "Detectado yarn - instalando com yarn..."
        yarn install || npm install
    else
        log_info "Usando npm..."
        npm install
    fi
    
    log_info "✅ Dependências instaladas"
else
    log_error "package.json não encontrado!"
    exit 1
fi

# 3. Build do frontend
echo ""
echo "3️⃣  Compilando frontend (Vite React)..."
if npm run build > /tmp/build.log 2>&1; then
    log_info "✅ Build concluído com sucesso"
    
    # Verificar se dist foi criado
    if [ -d "dist" ]; then
        DIST_SIZE=$(du -sh dist | cut -f1)
        log_info "Pasta dist/ criada: $DIST_SIZE"
        
        # Listar ficheiros
        log_info "Ficheiros em dist/:"
        ls -la dist/ | head -10
    else
        log_error "dist/ NÃO FOI CRIADO!"
        cat /tmp/build.log
        exit 1
    fi
else
    log_error "Build FALHOU!"
    log_error "Veja log em: /tmp/build.log"
    cat /tmp/build.log
    exit 1
fi

# 4. Verificar .htaccess
echo ""
echo "4️⃣  Verificando .htaccess..."
if [ -f "dist/.htaccess" ]; then
    if grep -q "AddType application/javascript" dist/.htaccess; then
        log_info "✅ dist/.htaccess configurado corretamente"
    else
        log_warn "⚠️  dist/.htaccess sem MIME types - adicionando..."
        cat > dist/.htaccess << 'EOF'
<IfModule mod_mime.c>
  AddType application/javascript .js
  AddType application/ecmascript .js
  AddType application/wasm .wasm
  AddEncoding gzip .js.gz .css.gz
</IfModule>

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
EOF
        log_info "✅ .htaccess criado/atualizado"
    fi
else
    log_warn "⚠️  dist/.htaccess não encontrado - criando..."
    cat > dist/.htaccess << 'EOF'
<IfModule mod_mime.c>
  AddType application/javascript .js
  AddType application/ecmascript .js
  AddType application/wasm .wasm
  AddEncoding gzip .js.gz .css.gz
</IfModule>

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
EOF
    log_info "✅ .htaccess criado"
fi

# 5. Verificar ficheiros compilados
echo ""
echo "5️⃣  Verificando ficheiros compilados..."
if ls dist/assets/*.js 1> /dev/null 2>&1; then
    JS_COUNT=$(ls dist/assets/*.js | wc -l)
    log_info "✅ $JS_COUNT ficheiros JavaScript encontrados"
    log_info "Primeiros ficheiros:"
    ls -lh dist/assets/*.js | head -5
else
    log_error "❌ Nenhum ficheiro .js em dist/assets!"
    log_error "Build pode ter falhado"
    exit 1
fi

# 6. Verificar index.html
echo ""
echo "6️⃣  Verificando index.html..."
if [ -f "dist/index.html" ]; then
    log_info "✅ dist/index.html encontrado"
    
    # Verificar se referencia assets compilados
    if grep -q 'assets/index' dist/index.html; then
        log_info "✅ index.html referencia assets compilados corretamente"
    else
        log_warn "⚠️  index.html pode não estar referenciando assets compilados"
        grep "script\|link" dist/index.html | head -5 || true
    fi
else
    log_error "❌ dist/index.html NÃO ENCONTRADO!"
    exit 1
fi

# 7. Limpeza
echo ""
echo "7️⃣  Limpeza..."
rm -f /tmp/build.log
log_info "✅ Ficheiros temporários removidos"

# Final summary
echo ""
echo "================================================"
echo -e "${GREEN}✅ DEPLOYMENT CONCLUÍDO COM SUCESSO!${NC}"
echo "================================================"
echo ""
echo "📋 Resumo:"
echo "   • Frontend compilado ✅"
echo "   • dist/ criado com assets ✅"
echo "   • .htaccess configurado ✅"
echo "   • Pronto para servir ✅"
echo ""
echo "🌐 Acesse: https://seudominio.com"
echo "📖 Docs: DEPLOYMENT.pt.md"
echo ""
