# ⚠️ LEIA-ME PRIMEIRO - Resolução do Erro de Deploy

Olá! Identifiquei e resolvi o problema da **tela branca** no seu deploy Hostinger. 

---

## 🎯 O Problema
```
Failed to load module script: Expected JavaScript-or-Wasm module script 
but the server responded with a MIME type of "text/plain"
```

**Por quê?** O servidor Hostinger está servindo ficheiros `.js` com tipo MIME errado (text/plain em vez de application/javascript).

---

## ✅ O Que Fiz

### 1. **Atualizado `.htaccess`** 
✅ `dist/.htaccess` - adicionado MIME types corretos  
✅ `public/.htaccess` - adicionado MIME types globais

### 2. **Corrigido `.env`**  
✅ Resolvido merge conflict  
✅ Preparado para production (mudare seu domínio!)

### 3. **Criado fallback Nginx**
✅ `nginx.conf` - caso Hostinger use Nginx em vez de Apache

### 4. **Documentação Completa**
✅ `DEPLOYMENT.pt.md` - guia detalhado  
✅ `QUICK_FIX.md` - troubleshooting rápido  
✅ `FIX_CHECKLIST.md` - checklist de verificação  
✅ `deploy.sh` - script de deployment

---

## 🚀 O Que Você Precisa Fazer Agora

### **Passo 1: Atualizar `.env` com seu domínio**
```env
VITE_API_URL=https://SEUDOMINIO.COM/api/v1  # ← MUDAR!
VITE_BACKEND_URL=https://SEUDOMINIO.COM      # ← MUDAR!
```

### **Passo 2: Fazer build do projeto**
```bash
npm run build
```

### **Passo 3: Fazer upload para Hostinger**
Upload a pasta `dist/` inteira para `public_html/` (ou raiz) via FTP/SFTP:
```
public_html/
└── dist/
    ├── .htaccess       ← IMPORTANTE! Tem os MIME types
    ├── index.html
    ├── assets/
    │   ├── index-*.js
    │   └── index-*.css
    └── ...
```

### **Passo 4: Hard refresh no browser**
- Abrir DevTools (F12)
- Network tab
- Hard refresh: **Ctrl+Shift+R** (Windows) ou **Cmd+Shift+R** (Mac)
- Procurar por `index-*.js` e verificar se `Content-Type` é `application/javascript`

✅ **Se aparecer `application/javascript`** → Problema resolvido! 🎉  
❌ **Se ainda aparecer `text/plain`** → Ver "Se Ainda Não Funcionar" abaixo

---

## ⚠️ Se Ainda Não Funcionar

### **1. Verificar se `.htaccess` foi feito upload**
- Abrir File Manager da Hostinger
- Verificar se `dist/.htaccess` existe e tem conteúdo

### **2. Contactar Hostinger**
Abrir ticket de suporte e informar:

```
Assunto: Ficheiros JavaScript sendo servidos como text/plain

Descrição:
"Tenho um projeto React/Vite em /dist/
Os ficheiros .js estão sendo servidos com MIME type text/plain 
em vez de application/javascript.

Ficheiro .htaccess em /dist/ contém AddType application/javascript .js

Podem:
1. Confirmar que mod_rewrite está ativado (Apache)
2. Ou aplicar tipos MIME correctamente (Nginx)
3. Ou informar qual servidor usam (Apache/Nginx)"
```

---

## 📁 Ficheiros Importantes

| Ficheiro | O que faz | Status |
|----------|-----------|--------|
| `dist/.htaccess` | Redireciona URLs + define MIME types | ✅ Atualizado |
| `.env` | Configuração App | ✅ Corrigido |
| `DEPLOYMENT.pt.md` | Guia completo deployment | ✅ Criado |
| `QUICK_FIX.md` | Troubleshooting rápido | ✅ Criado |
| `nginx.conf` | Config Nginx (fallback) | ✅ Criado |

---

## 💡 Dicas Importantes

1. **Sempre fazer hard refresh** após deployment (Ctrl+Shift+R)
2. **Verificar DevTools** → Network → procurar Content-Type
3. **Não confundir**: 
   - `public/` = pasta do projeto (frontend source)
   - `dist/` = pasta de build (ficheiros compilados para servidor)
4. **Se usar subdirectório**, actualizar `vite.config.ts`:
   ```typescript
   export default defineConfig({
     base: '/React/',  // Se dist está em /React/
     // ...
   })
   ```

---

## 📞 Próximos Passos

1. ✅ **Você fez agora**: Ler este arquivo
2. 📝 **Próximo**: Atualizar `.env` com seu domínio
3. 🔨 **Depois**: Fazer `npm run build`
4. 📤 **Depois**: Upload `dist/` para Hostinger
5. 🔄 **Depois**: Hard refresh + verificar DevTools
6. ✅ **Final**: Teste completo da aplicação

---

## 📖 Para Mais Informações

- **Deployment detalhado**: Ler `DEPLOYMENT.pt.md`
- **Troubleshooting rápido**: Ler `QUICK_FIX.md`
- **Checklist verificação**: Ler `FIX_CHECKLIST.md`

---

## ❓ FAQ Rápido

**P: Qual é a diferença entre Apache e Nginx?**  
R: Apache usa `.htaccess`, Nginx não. Se Hostinger usa Nginx, .htaccess não funciona.

**P: Preciso de fazer git commit?**  
R: Sim! Os ficheiros `.htaccess` e `.env` foram atualizados.

**P: O backend está com problemas também?**  
R: Se API falhar depois, verificar `backend/.env` e CORS config.

**P: Posso fazer deploy sem git?**  
R: Sim, fazer upload manual via FTP da pasta `dist/` + atualizar `.env`.

---

**Status**: ✅ Soluções implementadas  
**Próximo**: Upload para Hostinger  
**Tempo estimado**: 15 minutos

Boa sorte! 🍀
