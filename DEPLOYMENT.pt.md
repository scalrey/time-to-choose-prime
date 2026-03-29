# 📱 Guia de Deployment - Time to Choose Prime & Transfers

## Estrutura do Projeto

Este é um **monorepo** com:
- **Frontend**: React + Vite (pasta raiz: `src/`, build: `dist/`)
- **Backend**: Laravel 12 (pasta: `backend/`)

---

## 🚀 Deployment na Hostinger

### ✅ Pré-requisitos

1. **SSH Access** ativado na conta Hostinger
2. **Node.js 18+** instalado no servidor
3. **Composer** instalado para Laravel
4. **Git** instalado (se fazer clone direto)

---

## 📋 Passos de Deployment

### 1. **Estrutura de Pastas Esperada**

Na Hostinger, a estrutura esperada é:

```
public_html/
├── index.php          (aponta para /backend/public/index.php)
├── .htaccess          (redireciona para backend/public)
└── app/ config/ routes/ ...   (ficheiros do Laravel)
```

ou

```
public_html/
├── dist/              (ficheiros compilados do React/Vite)
│   └── assets/
│   └── index.html
│   └── .htaccess
├── api/               (backend Laravel)
│   └── index.php
└── .htaccess
```

### 2. **Opção A: Frontend em Subpasta (RECOMENDADO)**

Se o React/Vite estiver em `public_html/dist/`:

1. **Fazer build do frontend:**
   ```bash
   npm run build
   ```

2. **Copiar pasta `dist/` para `public_html/`** via FTP/SFTP ou SSH:
   ```bash
   rsync -avz dist/ user@hostinger:/public_html/dist/
   ```

3. **Verificar imports do API** em `src/lib/api.ts` ou equivalente:
   ```typescript
   // Certifique-se que aponta para o backend correto
   const API_BASE = "https://seudominio.com/api" 
   // ou se backend em subpasta:
   const API_BASE = "https://seudominio.com/api/api"
   ```

4. **Verificar vite.config.ts** - se base path está correto:
   ```typescript
   // Se em raiz: nada mudar (está bem)
   // Se em subpasta type /react:
   export default defineConfig({
     base: '/react/',
     // ...
   })
   ```

### 3. **Opção B: Frontend + Backend na Mesma Raiz**

1. **Configurar Laravel para servir React:**

Criar ficheiro `.htaccess` na raiz `public_html/`:

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /
    
    # Se request é para API (backend)
    RewriteCond %{REQUEST_URI} ^/api [OR]
    RewriteCond %{REQUEST_URI} ^/admin [OR]
    RewriteCond %{REQUEST_URI} ^/login
    RewriteRule ^(.*)$ backend/public/index.php [L]
    
    # Para assets do React
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule ^(.*)$ dist/index.html [L]
</IfModule>
```

### 4. **Permitir mod_rewrite no .htaccess**

Certifique-se que o `.htaccess` tem MIME types corretos:

```apache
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
```

---

## 🔧 Solução para Erro "MIME type text/plain"

### Se Hostinger está usando **Apache**:
✅ Atualizar `.htaccess` em `dist/` com MIME types (já feito)

### Se Hostinger está usando **Nginx**:
1. Abrir **Hostinger → Avançado → Web Server Configuration**
2. Adicionar configuração do `nginx.conf` fornecido
3. ou Contactar suporte Hostinger para adicionar MIME types globalmente

### Se ainda não funciona:
1. **Clear browser cache** (Ctrl+Shift+Del)
2. **Hard refresh** (Ctrl+Shift+R ou Cmd+Shift+R)
3. Contactar suporte Hostinger para activar `mod_rewrite` e MIME types

---

## 📝 Variáveis de Ambiente

### Frontend (.env)
```env
VITE_API_URL=https://seudominio.com/api
VITE_SUPABASE_URL=sua_url_aqui
VITE_SUPABASE_ANON_KEY=sua_key_aqui
```

### Backend (backend/.env)
```env
APP_URL=https://seudominio.com
CORS_ALLOWED_ORIGINS=https://seudominio.com

# Se frontend em subpasta:
CORS_ALLOWED_ORIGINS=https://seudominio.com,https://seudominio.com/dist

DATABASE_URL=...
```

---

## 🔍 Verificação de Deploy

1. **Abrir DevTools** (F12)
2. **Abrir aba "Network"**
3. **Recarregar página** (F5)
4. **Procurar por `index-*.js`**
5. **Clicar no ficheiro**
6. **Na aba "Headers", procurar por "Content-Type"**
   - ✅ Correto: `Content-Type: application/javascript`
   - ❌ Errado: `Content-Type: text/plain`

Se aparecer "text/plain", contacte suporte Hostinger.

---

## 🐛 Troubleshooting

| Problema | Solução |
|----------|---------|
| Tela branca | Clear cache, hard refresh (Ctrl+Shift+R) |
| 404 não encontrado | Verificar paths nos imports, CORS |
| MIME type text/plain | Atualizar .htaccess com AddType, ou activar mod_rewrite |
| API calls falhando | Verificar CORS url backend, variáveis .env |
| Assets não carregam | Verificar base path em vite.config.ts |

---

## 📞 Suporte Hostinger

Se precisar activar mod_rewrite ou configurar MIME types:

1. **Abrir ticket de suporte Hostinger**
2. Informar:
   - "Preciso de mod_rewrite activado em public_html"
   - "Preciso que ficheiros .js sejam servidos como application/javascript"
   - "Projeto React/Vite em pasta /dist com .htaccess"

---

**Versão**: 1.0 | **Última atualização**: 2026-03-29
