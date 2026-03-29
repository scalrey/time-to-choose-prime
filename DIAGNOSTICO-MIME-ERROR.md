# 🚨 DIAGNÓSTICO - Por Que Tela Branca Persiste

## O Que Vi Nas Imagens

###  Parte 1: Logs do Deployment
```
Deployment start
Repository https://github.com/scalrey/time-to-choose-prime.git
Checking project directory is empty
Project directory is git repository
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
Looking for composer.lock file
composer.lock file was not found
Looking for composer.json file
composer.json file was not found
Deployment end
```

**O Problema:** Hostinger apenas **CLONOU** o repositório, não fez build!

### Parte 2: Erro no Console
```
Failed to load module script: Expected a JavaScript-or-Wasm module script 
but the server responded with a MIME type of "text/plain"
```

**Causa:** Está tentando servir `/src/main.tsx` (ficheiro source) como módulo, e o servidor responde "text/plain".

### Parte 3: O Fluxo Errado
```
❌ Git clone
❌ Sem `npm install`
❌ Sem `npm run build`
❌ Pasta `dist/` não existe
❌ Servidor tenta servir /src/main.tsx direto
❌ Retorna text/plain (é um ficheiro raw)
❌ Browser não consegue carregar como módulo JS
❌ Tela branca
```

---

## 🔧 Solução: Forçar Build via SSH

O Hostinger permite SSH. Você precisa:

### **1. Conectar via SSH**

```bash
# No seu terminal local (Windows PowerShell, macOS Terminal, Linux)
ssh seu_usuario@timetochoose.messehuambo.com

# Ou se usar IP:
ssh seu_usuario@seu_ip_hostinger
```

### **2. Navegar para o diretório**

```bash
# Verificar onde está o código
cd public_html
# ou
cd /home/seu_usuario/public_html

# Confirmar que está no lugar certo
pwd
ls -la  # Deve ver: src/, dist/, backend/, package.json, etc
```

### **3. Executar build (SUPER IMPORTANTE!)**

```bash
# Instalar dependências (primeira vez ou se houver changes)
npm install

# Compilar o frontend
npm run build

# Verificar se dist foi criado
ls -la dist/
# Deve mostrar:
# - assets/
# - index.html
# - .htaccess
```

### **4. Configurar .htaccess**

```bash
# Garantir que .htaccess está em dist/
cd dist/
cat .htaccess

# Se estiver vazio ou sem AddType, criar:
cat > .htaccess << 'EOF'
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

chmod 644 .htaccess
```

### **5. Verificar se assets existem**

```bash
# Deve ter ficheiros .js em dist/assets/
ls -lh dist/assets/*.js

# Exemplo válido:
# -rw-r--r-- 1 user group 245K index-C4VSaMpt.js
# -rw-r--r-- 1 user group  15K index-B31IwI8q.css
```

### **6. Testar no browser**

```bash
# Voltar para raiz do projeto
cd ..

# Mostrar URL de acesso
echo "Acesse: https://$(hostname -f)"
# ou
echo "Acesse: https://timetochoose.messehuambo.com"
```

Depois:
- Abrir DevTools (F12)
- Network tab
- Hard refresh (Ctrl+Shift+R)
- Procurar "index-*.js"
- Ver "Content-Type" → deve ser "application/javascript"

---

## ✅ Ou Usar Script Automático

Se preferir, use o script que criei:

```bash
# Make executable
chmod +x production-deploy.sh

# ANTES DE RODAR, editar o script:
# Abrir: nano production-deploy.sh
# Mudar: PROJECT_ROOT="/home/seu_user/public_html"
# Para seu caminho real!

# Depois rodar:
./production-deploy.sh
```

---

## 🎯 Resumo

| Passo | Comando | Propósito |
|-------|---------|----------|
| 1 | `cd public_html` | Ir para diretório raiz |
| 2 | `npm install` | Instalar dependências |
| 3 | `npm run build` | **CRUCIAL** - Compilar o código |
| 4 | `cat .htaccess` | Verificar MIME types |
| 5 | `ls dist/assets/` | Confirmar que assets existem |
| 6 | Hard refresh browser | Limpar cache e testar |

---

## 🤔 Por Que o Hostinger Não Faz Build Automaticamente?

O Hostinger é um shared hosting baseado em **Apache**, não tem integração automática como:
- Vercel
- Netlify  
- GitHub Actions
- Digital Ocean

Você PRECISA:
- ✅ Fazer SSH e rodar `npm run build` manualmente, OU
- ✅ Configurar um webhook no GitHub (requer extra), OU
- ✅ Usar CI/CD pipeline (GitHub Actions)

**Mais fácil:** Rodar SSH uma vez = problema resolvido! 

---

## ⚠️ Importante: Guardar .env

Depois de fazer build, se fizer `git commit`, certifique-se que `.env` é ignorado:

```bash
# Verificar se .env está em gitignore
grep "^.env" .gitignore

# Se não estiver, adicionar
echo ".env" >> .gitignore
```

Assim suas keys/secrets não ficam públicas no GitHub.

---

## 🆘 Se Persistir Erro Após Build

Se depois de rodar `npm run build` e hard refresh ainda mostrar "text/plain":

1. **Contactar Hostinger support:**
   ```
   Assunto: Ficheiros .js sendo servidos como text/plain
   
   Descrição: Tenho configurado .htaccess com AddType application/javascript
   Diretório: /home/seu_user/public_html/dist/.htaccess
   Ficheiros: /home/seu_user/public_html/dist/assets/*.js
   
   Pode confirmar que:
   1. mod_rewrite está ativado
   2. mod_mime está ativado
   3. Apache está respeitando .htaccess
   ```

2. **Ou pedir que crie .htaccess na raiz também:**
   ```bash
   cat > /home/seu_user/public_html/.htaccess << 'EOF'
   <IfModule mod_mime.c>
     AddType application/javascript .js .mjs
     AddType application/wasm .wasm
   </IfModule>
   EOF
   ```

---

**Status**: 🔴 Você está aqui - precisa rodar SSH build 

**Próximo**: SSH → npm run build → Hard refresh → ✅ Pronto!
