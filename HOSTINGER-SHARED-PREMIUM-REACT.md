# 🚀 Hostinger Shared Premium + React/Vite - Setup Completo

Parabéns! Seu plano **Shared Premium** suporta Node.js nativo - isto é game changer! ✨

---

## ✅ O Que Seu Plano Permite

```
✅ Node.js 24.x, 22.x, 20.x, 18.x (escolher versão)
✅ npm, yarn, pnpm
✅ React, Vite, Astro, Next.js, etc
✅ Webhook do GitHub (auto-deploy)
✅ SSH access
✅ Node CLI tools
```

**Isto significa:** Pode fazer build automático após cada git push! 🎉

---

## 🎯 Melhor Abordagem para Seu Plano

### **Opção A: Deploy com Webhook (RECOMENDADO - Automático)**

Se Hostinger suporta webhooks:

1. **Cada vez que faz `git push`:**
   ```
   GitHub → Hostinger Webhook → ssh && npm run build
   ```

2. **Ficheiros necessários:**
   - `build-hook.sh` (roda em servidor)
   - GitHub webhook configurado

### **Opção B: Deploy Manual via SSH (Simples)**

Se webhook não funcionar:

```bash
ssh seu_usuario@timetochoose.messehuambo.com

cd public_html
git pull origin main
npm install
npm run build
```

---

## 📋 Pré-requisitos em Hostinger

1. **Verificar Node.js acesso:**
   ```bash
   ssh seu_usuario@timetochoose.messehuambo.com
   node --version
   npm --version
   ```

2. **Se não mostrar versão:**
   - Entrar Hostinger → Node.js
   - Selecionar: Node.js 20.x ou 24.x
   - Activar

3. **Verificar que `public_html` é seu working directory:**
   ```bash
   which node
   # OUTPUT: /home/seu_usuario/.nvm/versions/node/v20.x/bin/node
   ```

---

## 🔧 Configuração Passo a Passo

### **1. Entrada via SSH**

```bash
ssh seu_usuario@timetochoose.messehuambo.com
```

### **2. Configurar Ambiente Node**

```bash
# Verificar versão
node --version
npm --version

# Se precisar mudar versão, usar nvm:
nvm list
nvm use 20
```

### **3. Posicionar Código Correcto**

```bash
cd /home/seu_usuario/public_html

# Verificar se tem repositório
ls -la .git

# Se não existir, clonar:
rm -rf *
git clone https://github.com/scalrey/time-to-choose-prime.git .

# Ou se já existe:
git pull origin main
```

### **4. Instalar Dependências**

```bash
npm install --production
# Para desenvolvimento: npm install (sem flag)
```

### **5. Fazer Build**

```bash
npm run build

# Verificar output
ls -la dist/
```

### **6. Configurar .htaccess**

```bash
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
  RewriteRule . /index.html [L]
</IfModule>
EOF

chmod 644 dist/.htaccess
```

### **7. Permissões Finais**

```bash
chmod 755 dist
chmod 755 dist/assets
find dist -type f -exec chmod 644 {} \;
find dist -type d -exec chmod 755 {} \;
```

---

## 🔄 Deploy Automático com Webhook

Se Hostinger permitir webhooks, criar ficheiro em raiz:

### `deploy.sh` (na raiz do servidor)

```bash
#!/bin/bash
set -e

PROJECT_ROOT="/home/seu_usuario/public_html"
cd "$PROJECT_ROOT"

# Pull código
git pull origin main

# Instalar dependências
npm install --production

# Build
npm run build

# Permissões
chmod 644 dist/.htaccess

echo "✅ Deploy completo!"
```

### Configurar Webhook GitHub

1. **GitHub Repo → Settings → Webhooks**
2. **Add webhook:**
   - URL: `https://timetochoose.messehuambo.com/deploy.php` (ou endpoint Hostinger)
   - Content type: `application/json`
   - Events: `Push events`

### Deploy.php (receber webhook)

```php
<?php
// webhook-handler.php NO ROOT DA SUA APLICAÇÃO

$json = file_get_contents('php://input');
$payload = json_decode($json);

// Validar token (criar em GitHub)
if ($_SERVER['HTTP_X_HUB_SIGNATURE_256'] !== 'sha256=' . hash_hmac('sha256', $json, 'sua_github_secret')) {
    http_response_code(401);
    exit('Unauthorized');
}

// Executar deploy
shell_exec('cd /home/seu_usuario/public_html && ./deploy.sh > /tmp/deploy.log 2>&1 &');

http_response_code(200);
echo json_encode(['status' => 'deploying']);
?>
```

---

## 🎯 Fluxo Automático (Com Webhook)

```
1. Faz git push local → GitHub
   ↓
2. GitHub envia webhook → seu servidor
   ↓
3. PHP recebe e executa deploy.sh
   ↓
4. SSH: git pull + npm install + npm run build
   ↓
5. Site actualizado automaticamente! ✅
```

**Tempo:** ~2-3 minutos após git push

---

## 📝 Verificação Final

Depois de fazer build:

### Terminal SSH

```bash
# Verificar que dist/ tem assets
ls -lh dist/assets/

# Exemplo output:
# -rw-r--r-- index-C4VSaMpt.js (250K)
# -rw-r--r-- index-B31IwI8q.css (50K)

# Verificar .htaccess
cat dist/.htaccess | head -5
# Deve ter: AddType application/javascript
```

### Browser

1. Abrir: `https://timetochoose.messehuambo.com`
2. F12 → Network
3. Ctrl+Shift+R (hard refresh)
4. Procurar `index-*.js`
5. Ver header: `Content-Type: application/javascript` ✅

---

## 🛡️ Segurança

1. **Nunca commitir .env:**
   ```bash
   git update-index --skip-worktree .env
   ```

2. **Proteger webhook:**
   - Usar GitHub secret token
   - Validar HMAC signature
   - Usar HTTPS

3. **Permissões ficheiros:**
   - Assets: 644 (rw-r--r--)
   - Diretórios: 755 (rwxr-xr-x)
   - .htaccess: 644

4. **Variáveis sensíveis:**
   - Guardar em `.env` (não versionado)
   - Carregar em `public_html/.env`
   - Usar em `src/lib/api.ts`

---

## 🚨 Troubleshooting

| Problema | Solução |
|----------|---------|
| `npm: command not found` | Activar Node.js em Hostinger panel |
| `Permission denied` | `chmod +x deploy.sh` |
| Webhook não funciona | Rodar `./deploy.sh` manual para testar |
| npm install lento | Usar `npm ci` (mais rápido) |
| Assets 404 | Verificar `base` em vite.config.ts |
| MIME type ainda text/plain | Contactar Hostinger para activar mod_mime |

---

## 📋 Checklist Setup

- [ ] SSH access confirmado
- [ ] Node.js 20+ activado em Hostinger
- [ ] Repositório clonado em `/public_html`
- [ ] `npm install` rodado
- [ ] `npm run build` bem-sucedido
- [ ] `dist/` criado com assets
- [ ] `.htaccess` com MIME types
- [ ] Permissões configuradas
- [ ] Hard refresh carrega página
- [ ] DevTools mostra `application/javascript`
- [ ] [ ] Webhook GitHub configurado (opcional)

---

## 🎁 Bonus: Scripts Úteis

### Auto-build ao trabalhar

```bash
# Terminal local (seu PC)
npm run build && rsync -avz dist/ seu_usuario@timetochoose.messehuambo.com:/public_html/dist/
```

### Monitor de build

```bash
# SSH
watch -n 5 'ls -lh dist/assets/ | head -5'
```

### Limpar e rebuild

```bash
# SSH
rm -rf dist node_modules package-lock.json
npm install
npm run build
```

---

## 📞 Próximos Passos

1. ✅ **SSH → node --version** (confirmar Node.js)
2. ✅ **SSH → npm install && npm run build**
3. ✅ **Hard refresh → DevTools verificar**
4. ✅ (Opcional) **Configurar webhook GitHub**

---

**Tempo estimado:** 10-15 minutos para setup completo  
**Depois:** Cada `git push` auto-deploya (se webhook configurado)! 🚀

Precisa de ajuda com webhook ou alguma parte específica?
