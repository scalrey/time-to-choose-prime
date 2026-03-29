#!/bin/bash
# Production deployment script para Hostinger
# Executar manualmente via SSH:
# chmod +x ./production-deploy.sh && ./production-deploy.sh

set -e

echo "=========================================="
echo "🚀 PRODUCTION DEPLOYMENT - TIME TO CHOOSE"
echo "=========================================="
echo ""

# Define paths (MUDAR CONFORME NECESSÁRIO!)
PROJECT_ROOT="/home/seu_user/public_html"  # ← ADAPTAR PARA SEU CAMINHO!
FRONTEND_OUTPUT="$PROJECT_ROOT/dist"
BACKEND_PATH="$PROJECT_ROOT/backend"

echo "📂 Caminhos:"
echo "   Project Root: $PROJECT_ROOT"
echo "   Frontend Output: $FRONTEND_OUTPUT"
echo "   Backend: $BACKEND_PATH"
echo ""

# Verificar se está no diretório correto
if [ ! -f "$PROJECT_ROOT/package.json" ]; then
    echo "❌ ERRO: package.json não encontrado em $PROJECT_ROOT"
    echo "   Mudar PROJECT_ROOT no script!"
    exit 1
fi

cd "$PROJECT_ROOT"
echo "✅ Mudado para: $(pwd)"
echo ""

# Step 1: Atualizar código do GitHub
echo "1️⃣  Puxando código do GitHub..."
git fetch origin
git reset --hard origin/main
git pull origin main
echo "✅ Código atualizado"
echo ""

# Step 2: Instalar dependências Node
echo "2️⃣  Instalando dependências Node..."
npm install --production
echo "✅ Dependências Node instaladas"
echo ""

# Step 3: Build do frontend
echo "3️⃣  Compilando React + Vite..."
npm run build
if [ ! -d "$FRONTEND_OUTPUT" ]; then
    echo "❌ ERRO: dist/ não foi criado!"
    exit 1
fi
echo "✅ Frontend compilado: $FRONTEND_OUTPUT"
echo ""

# Step 4: Verificar .htaccess
echo "4️⃣  Configurando .htaccess com MIME types..."
cat > "$FRONTEND_OUTPUT/.htaccess" << 'HTACCESS'
<IfModule mod_mime.c>
  AddType application/javascript .js
  AddType application/ecmascript .js
  AddType application/wasm .wasm
  AddEncoding gzip .js.gz .css.gz
  AddEncoding gzip .css.gz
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
HTACCESS
echo "✅ .htaccess criado"
echo ""

# Step 5: Permissões
echo "5️⃣  Configurando permissões..."
chmod 755 "$FRONTEND_OUTPUT"
chmod 644 "$FRONTEND_OUTPUT/.htaccess"
find "$FRONTEND_OUTPUT" -type f -exec chmod 644 {} \;
find "$FRONTEND_OUTPUT" -type d -exec chmod 755 {} \;
echo "✅ Permissões configuradas"
echo ""

# Step 6: Verificação final
echo "6️⃣  Verificação final..."
ASSET_COUNT=$(find "$FRONTEND_OUTPUT/assets" -name "*.js" 2>/dev/null | wc -l)
if [ "$ASSET_COUNT" -eq 0 ]; then
    echo "⚠️  AVISO: Nenhum ficheiro .js encontrado em assets/"
else
    echo "✅ $ASSET_COUNT ficheiros JS compilados encontrados"
fi

if [ ! -f "$FRONTEND_OUTPUT/index.html" ]; then
    echo "❌ ERRO: index.html não encontrado!"
    exit 1
fi
echo "✅ index.html presente"
echo ""

# Backend (opcional)
if [ -d "$BACKEND_PATH" ]; then
    echo "7️⃣  Backend Laravel detectado..."
    if [ -f "$BACKEND_PATH/composer.json" ]; then
        echo "   Instalando dependências Composer..."
        cd "$BACKEND_PATH"
        composer install --no-dev --optimize-autoloader
        
        # Gerar APP_KEY se não existir
        if ! grep -q "APP_KEY=" "$BACKEND_PATH/.env"; then
            echo "   Gerando APP_KEY..."
            php artisan key:generate
        fi
        
        echo "✅ Backend pronto"
    fi
    cd "$PROJECT_ROOT"
fi

echo ""
echo "=========================================="
echo "✅ DEPLOYMENT COMPLETO COM SUCESSO!"
echo "=========================================="
echo ""
echo "📊 Resumo:"
echo "   ✅ Frontend compilado"
echo "   ✅ Assets criados ($ASSET_COUNT .js)"
echo "   ✅ .htaccess configurado"
echo "   ✅ Permissões configuradas"
echo ""
echo "🌐 Teste: https://$(grep -oP 'APP_URL=\K[^/]*' $PROJECT_ROOT/.env 2>/dev/null || echo 'seudominio.com')"
echo ""
