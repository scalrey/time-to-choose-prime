# 🎯 ACÇÃO IMEDIATA - Tire MIME Error Para Já

## ⚡ Opção 1: 5 Minutos (Recomendado)

Se tem acesso SSH ao Hostinger, faça **AGORA**:

### Passo 1: Conectar SSH
```bash
ssh seu_usuario@timetochoose.messehuambo.com
# Digitar senha
```

### Passo 2: Os Comandos Mágicos
```bash
cd public_html
npm install
npm run build
chmod 644 dist/.htaccess
```

### Passo 3: Testar
- Abrir: https://timetochoose.messehuambo.com
- F12 → Network → Ctrl+Shift+R
- Procurar `index-*.js`
- Ver "Content-Type:"
  - ✅ Se `application/javascript` → PRONTO! 🎉
  - ❌ Se `text/plain` → ir para Opção 2

---

## ⚙️ Opção 2: Se SSH Não Funciona (File Manager)

### Passo 1: Hostinger File Manager
1. Entrar Hostinger → File Manager
2. Navegar para: `/public_html/`
3. Procurar pasta `dist/`

### Passo 2: Se `dist/` EXISTE
- Abrir `dist/.htaccess`
- Verificar se tem:
  ```
  AddType application/javascript .js
  ```
- Se não tiver, editar e adicionar:
  ```
  <IfModule mod_mime.c>
    AddType application/javascript .js
    AddType application/wasm .wasm
  </IfModule>
  ```

### Passo 3: Se `dist/` NÃO EXISTE
- ❌ Build não foi feito!
- Você PRECISA de SSH para fazer `npm run build`
- Ou pedir ao Hostinger para:
  1. Instalar Node.js
  2. Criar hook de deployment que roda: `npm install && npm run build`

---

## 🔧 Opção 3: Configuração Apache/Nginx Extra

Se depois do build ainda der erro:

### Criar arquivo extra na raiz

1. **SSH:**
   ```bash
   cd /home/seu_usuario/public_html
   cat > .htaccess << 'EOF'
   <IfModule mod_mime.c>
     AddType application/javascript .js .mjs
     AddType application/wasm .wasm
     AddEncoding gzip .js.gz
     AddEncoding gzip .css.gz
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
   ```

2. **No File Manager:**
   - Criar arquivo: `.htaccess` na raiz
   - Adicionar conteúdo acima
   - Save

---

## 📞 Pedir Ajuda Hostinger

Se nada funcionar, abrir ticket:

```
Assunto: Ficheiros JavaScript com MIME type text/plain

Descrição:
"Tenho um site React/Vite deployado em /public_html/

Problema:
- Ficheiros .js em /public_html/dist/assets/ estão sendo servidos 
  com Content-Type: text/plain em vez de application/javascript
  
Tenho:
- .htaccess com AddType application/javascript .js
- Ficheiros foram compilados com `npm run build`
- Build foi bem-sucedido (dist/ contém assets)

Pode confirmar:
1. mod_rewrite está ativado?
2. mod_mime está ativado?  
3. .htaccess está sendo respeitado?
4. Pode forçar MIME type para .js? (Apache ou Nginx)

Ficheiro .htaccess: /public_html/dist/.htaccess
Local ficheiros: /public_html/dist/assets/"
```

Envie screenshot do DevTools mostrando Content-Type: text/plain.

---

## ✅ Checklist Final

- [ ] Conectei ao SSH OU tenho acesso ao File Manager
- [ ] Naveguei para /public_html/
- [ ] Fiz `npm install` (SSH) ou confirmei que package.json existe
- [ ] Fiz `npm run build` (SSH) ou confirmei que dist/ existe
- [ ] Verifiquei que dist/ contém:
  - [ ] `index.html`
  - [ ] `assets/` com ficheiros `.js`
  - [ ] `.htaccess` com MIME types
- [ ] Fiz hard refresh (Ctrl+Shift+R) no browser
- [ ] Abri DevTools → Network → procurei index-*.js
- [ ] Verifiquei Content-Type no header

---

## 🆘 Erros Comuns & Soluções

| Erro | Solução |
|------|---------|
| `npm: command not found` | SSH via Hostinger não tem Node.js. Pedir suporte. |
| `dist/ não existe` | Rodar: `npm run build` em SSH |
| `Cannot GET /` | Verificar que server está servindo dist/index.html |
| Ainda `text/plain` após build | Pedir Hostinger ativar mod_mime/mod_rewrite |
| CORS errors na API | Verificar backend .env CORS_ALLOWED_ORIGINS |
| Ficheiros 404 | Verificar que assets estão em dist/assets/ |

---

## 📊 Decision Tree

```
Vejo tela branca?
├─ Sim, tenho SSH acesso?
│  ├─ Sim
│  │  └─ npm install && npm run build
│  │     └─ Hard refresh
│  │        └─ ✅ Pronto?
│  │           ├─ Sim → Comemora! 🎉
│  │           └─ Não → Contactar Hostinger Step 3
│  └─ Não
│     ├─ Usar File Manager
│     │  ├─ Criar/editar .htaccess com MIME types
│     │  └─ Hard refresh
│     │     └─ ✅ Pronto?
│     │        ├─ Sim → Comemora! 🎉
│     │        └─ Não → Contactar Hostinger passo 📞
│     └─ Não tem File Manager também?
│        └─ Contactar Hostinger para SSH
```

---

## 🎁 Pro Tips

1. **Browser Cache Persistente?**
   - Abrir: DevTools → Settings (⚙️)
   - Ligar: "Disable cache (while DevTools open)"
   - Deixar DevTools aberto durante teste

2. **Não Confunda:**
   - `/src/main.tsx` = ficheiro source (raw, text/plain) ❌
   - `/dist/assets/index-ABC.js` = ficheiro compilado (application/javascript) ✅

3. **Se tiver CI/CD (GitHub Actions):**
   - Pode configurar deploy automático
   - Mas isso é avançado - deixar para depois

4. **Guardar .env Seguro:**
   - Nunca fazer push do .env para GitHub
   - Usar `.env.example` com placeholders
   - Copiar `.env.example` → `.env` localmente

---

**Status**: 🟡 Pronto para acção  
**Próximo**: Escolha Opção 1, 2 ou 3 acima  
**Tempo**: 5-15 minutos

Qual opção vai tentar primeiro?
