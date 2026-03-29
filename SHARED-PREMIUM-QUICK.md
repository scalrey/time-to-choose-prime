# 🚀 HOSTINGER SHARED PREMIUM - Guia Rápido React/Vite

## ⚡ Situação Actual

✅ Tem Node.js nativo no plano  
✅ Pode fazer `npm run build` no servidor  
✅ Pode usar autodeployment com webhook  

---

## 🎯 MAS PRIMEIRO - Resolver a Tela Branca

### **5 Minutos Via SSH**

```bash
# 1. Conectar
ssh seu_usuario@timetochoose.messehuambo.com

# 2. Ir para o projeto
cd public_html

# 3-4. Construir frontend (COMANDO MÁGICO)
npm install
npm run build

# 5. Deixar pronto
chmod 644 dist/.htaccess
exit
```

Depois: Hard refresh no browser (Ctrl+Shift+R) = ✅ Pronto!

---

## ✅ Depois de Resolver Tela Branca

Se quer **autodeployment no futuro**, pode configurar webhook:

### GitHub → Automático Deploy

1. **Hostinger Panel:**
   - Verificar Node.js 20+ acesso
   - Confirm SSH está ativo

2. **Scripts já criados:**
   - `webhook-deploy.sh` ← Roda no servidor
   - `public/webhook.php` ← Recebe eventos GitHub

3. **GitHub Repo Settings:**
   - Add Webhook
   - URL: `https://timetochoose.messehuambo.com/webhook.php`
   - Secret: gera um em GitHub
   - Events: Push events

4. **Desde então:**
   - `git push` local → GitHub
   - GitHub notifica servidor
   - Servidor auto-compila + deploya
   - Site atualiza sozinho! ✅

---

## 📋 Resumo O Que Fazer

| Passo | O Quê | Quando |
|-------|-------|--------|
| 1 | SSH + npm build | **AGORA** (5 min) |
| 2 | Hard refresh test | Imediatamente após |
| 3 | Webhook setup | **DEPOIS** (opcional) |

---

## 🔍 Verificação SSH Rápida

Antes de rodar `npm install`, confirme Node.js:

```bash
ssh seu_usuario@timetochoose.messehuambo.com
node --version
npm --version
pwd
# Deve mostrar Node.js e /home/seu_usuario
```

Se diz "command not found":
- Hostinger Panel → Node.js
- Activar versão 20 ou 24
- Aguardar 2 minutos

---

## 📖 Documentos Completos Criados

| Ficheiro | Propósito |
|----------|-----------|
| `HOSTINGER-SHARED-PREMIUM-REACT.md` | Guia completo setup |
| `webhook-deploy.sh` | Script deploy automático |
| `public/webhook.php` | Handler GitHub webhook |
| `QUICK-REFERENCE.md` | Comandos copiar-colar |
| `SSH-SETUP-PT.md` | SSH passo a passo |

---

## 🎁 Bonus

Com seu plano Shared Premium, *pode também*:

- ✅ Versão Node.js customizada
- ✅ npm workspaces (monorepo)
- ✅ Cronjobs para CI
- ✅ PM2 para background tasks
- ✅ Reverse proxy setup

---

## ⚡ ACTION NOW

```bash
# Terminal local:
ssh seu_usuario@timetochoose.messehuambo.com
cd public_html
npm install && npm run build && chmod 644 dist/.htaccess
exit
```

Depois no browser: **Ctrl+Shift+R** = ✅ Pronto!

---

**Status:** Tá pronto a fazer SSH build? Sim → vá! 🚀
