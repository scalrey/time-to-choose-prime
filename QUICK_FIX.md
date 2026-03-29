# 🔧 Troubleshooting Rápido - MIME Type Error

## Problema
```
Failed to load module script: Expected a JavaScript-or-Wasm module script 
but the server responded with a MIME type of "text/plain"
```

---

## ✅ Solução Rápida (5 minutos)

### 1. **Verificar nos DevTools**
```
1. F12 → Network
2. Ctrl+Shift+R (hard refresh)
3. Procurar "index-*.js"
4. Clicar no ficheiro
5. Ver Header "Content-Type"
```

Se mostrar `text/plain` → continuar abaixo

### 2. **Sobre .htaccess (Apache)**
Se seu servidor é **Apache**:
- ✅ `.htaccess` em `dist/` está atualizado com MIME types
- Fazer upload de `dist/` inteiro para Hostinger
- Hard refresh (Ctrl+Shift+R)

Se usar **Nginx**:
- Apache .htaccess não funciona em Nginx
- Contactar Hostinger para aplicar `nginx.conf`

### 3. **Verificar .env**
```env
VITE_API_URL=https://SEUDOMINIO.COM/api/v1  ← MUDAR!
VITE_BACKEND_URL=https://SEUDOMINIO.COM      ← MUDAR!
```

### 4. **Se ainda não funciona**

**Opção A: Contactar Hostinger**
```
Assunto: Ativar MIME types para JavaScript

"Tenho projeto React em /dist - ficheiros .js estão 
sendo servidos como text/plain em vez de application/javascript"
```

**Opção B: Adicionar .htaccess extra**
Se tem acesso ao File Manager, crie ficheiro `.htaccess` em `public_html/`:

```apache
<IfModule mod_mime.c>
  AddEncoding gzip .gz
  AddType application/javascript .js
  AddType application/javascript .mjs
  AddType application/wasm .wasm
  AddType text/css .css
  AddType image/svg+xml .svg
  AddType application/json .json
</IfModule>
```

---

## 🚨 Checklist de verificação

- [ ] `dist/.htaccess` tem `AddType application/javascript .js`
- [ ] `.env` tem domínio correto em `VITE_API_URL`
- [ ] Fiz `npm run build` antes de fazer upload
- [ ] Fiz hard refresh no browser (Ctrl+Shift+R)
- [ ] DevTools mostram `Content-Type: application/javascript`

---

## 📋 Ficheiros Principais

| Caminho | Propósito |
|---------|-----------|
| `dist/.htaccess` | Redireciona URLs + MIME types |
| `.env` | Configuração (MUDAR DOMÍNIO!) |
| `dist/index.html` | Ficheiro entrada (auto-gerado) |
| `dist/assets/*.js` | Código React compilado |

---

## 🆘 Contactar Suporte Hostinger

Use este texto no ticket:

```
Problema: Tela branca em aplicação React/Vite
Erro: "MIME type text/plain" para ficheiros .js

Solução tentada:
- Adicionar .htaccess com AddType application/javascript .js
- Hard refresh do browser
- Build limpo com npm run build

Precisam de ativar:
- mod_rewrite para .htaccess (Apache)
- OU configurar MIME types corretamente (Nginx/Apache)

Link documentação:
- /dist/.htaccess → contém rewrite rules
- DEPLOYMENT.pt.md → guia completo

Servidor: [Selecione Apache ou Nginx]
```

---

## 💡 Pro Tips

1. **Cache agressivo no browser**: Sempre fazer Ctrl+Shift+R, não só F5
2. **Verpermissões**: chmod 644 .htaccess (se via SSH)
3. **Pasta correta**: dist/ deve estar em public_html/ ou raiz
4. **CORS**: Se API falhar depois, verificar backend CORS config

---

**Ainda com problemas?** Consulte `DEPLOYMENT.pt.md` para guia completo.
