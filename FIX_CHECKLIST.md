# ✅ Checklist de Fixes - Deploy Hostinger

## Problema Original
```
Failed to load module script: Expected JavaScript-or-Wasm module script 
but the server responded with a MIME type of "text/plain"
```

## ✅ Fixes Implementados (1/2)

### 1. **MIME Types no .htaccess** ✅
- [x] Atualizado `dist/.htaccess` com `AddType application/javascript .js`
- [x] Atualizado `public/.htaccess` com MIME types globais
- [x] Adicionado suporte para `.wasm` e `.gzip`

### 2. **Merge Conflict Resolvido** ✅
- [x] Corrigido `.env` (havia conflito de merge)
- [x] Definido `VITE_API_URL` para placeholder production

### 3. **Configuração Nginx** ✅
- [x] Criado `nginx.conf` como fallback (se Hostinger usar Nginx)
- [x] Configurado try_files para SPA routing
- [x] Definido MIME types para Nginx

### 4. **Documentação** ✅
- [x] Criado `DEPLOYMENT.pt.md` com guia completo

---

## 🚀 Próximos Passos (2/2) - VOCÊ PRECISA FAZER

### Passo 1: Atualizar na Hostinger
```bash
# Via SSH ou File Manager
1. Fazer logout
2. Fazer git pull (ou upload manual dos ficheiros alterados)
3. Executar: npm run build
4. Certificar que dist/ foi criado em public_html ou raiz
```

### Passo 2: Actualizar Variáveis de Ambiente
No ficheiro `.env` na Hostinger:
```env
# MUDAR para seu domínio real:
VITE_API_URL=https://seudominio.com/api/v1
VITE_BACKEND_URL=https://seudominio.com
```

### Passo 3: Contactar Hostinger (se ainda não funcionar)
Se depois dos fixes acima receber erro "text/plain":

**Abrir ticket Hostinger e pedir:**
```
Assunto: Ativar mod_rewrite e configurar MIME types

Descrição:
"Tenho um projeto React/Vite em /dist ou /public_html.

Preciso de:
1. Confirmar que mod_rewrite está ativado
2. Que ficheiros .js são servidos como application/javascript
3. Se usando Nginx, aplicar a config de /nginx.conf

Ficheiro .htaccess:
- Localização: /dist/.htaccess
- Versão: Contém AddType application/javascript .js"
```

### Passo 4: Teste Final
Depois dos fixes:

1. **Abrir DevTools** (F12)
2. **Abrir aba "Network"**
3. **Hard Refresh** (Ctrl+Shift+R)
4. **Procurar "index-*.js"**
5. **Clicar no ficheiro → aba "Headers"**

✅ **Correto:**
```
Content-Type: application/javascript
Status: 200
```

❌ **Ainda errado:**
```
Content-Type: text/plain
Status: 200
```

Se ainda der text/plain, contactar Hostinger support.

---

## 📋 Ficheiros Modificados

| Ficheiro | Alteração |
|----------|-----------|
| `dist/.htaccess` | ➕ Adicionado MIME types |
| `public/.htaccess` | ➕ Adicionado MIME types |
| `.env` | 🔧 Resolvido merge conflict |
| `nginx.conf` | ✨ Novo (fallback Nginx) |
| `DEPLOYMENT.pt.md` | ✨ Novo (documentação completa) |

---

## 💡 Diagnóstico Rápido

Se problema persistir, execute na terminal Hostinger:

```bash
# Ver MIME type do ficheiro
file -i dist/assets/index-*.js

# Deve retornar: text/javascript ou application/javascript
# Se retornar: text/plain - problema está no servidor Apache/Nginx

# Ver se mod_rewrite está ativado (Apache)
apache2ctl -M | grep rewrite

# Ver config nginx (Nginx)
nginx -T | grep mime.types
```

---

**Status**: 🟢 Metade das soluções implementadas
**Próximo**: Upload para Hostinger + teste

Qualquer dúvida, consulte `DEPLOYMENT.pt.md` para instruções detalhadas.
