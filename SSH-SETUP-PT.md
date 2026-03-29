# 📱 Como Fazer SSH no Hostinger - Passo a Passo

## ⚡ Resumo Rápido

Você precisa fazer **3 comandos** via SSH:
```bash
npm install
npm run build
chmod 644 dist/.htaccess
```

Depois a tela branca desaparece!

---

## 📋 Antes de Começar

### Verificar Acesso SSH

1. **Entrar em Hostinger → Conta**
2. **Ir para: SSH/Shell Access**
3. **Verificar se está "Active" (verde)**
4. **Copiar:**
   - **Host**: `timetochoose.messehuambo.com` (ou seu IP)
   - **Username**: seu usuário Hostinger
   - **Password**: sua senha (ou SSH key)
   - **Port**: geralmente `22` ou `2222`

Se não vê SSH/Shell Access ativo:
- Entrar em suporte Hostinger
- Pedir: "Activar SSH/Shell Access"

---

## 🪟 Windows - Usar PowerShell

### Passo 1: Abrir Terminal

```powershell
# Pressionar Windows + X, selecionar "Windows PowerShell (Admin)"
# Ou: Win + R → powershell → Enter
```

### Passo 2: Conectar ao Hostinger

```powershell
# MUDAR: timetochoose.messehuambo.com → seu domínio
#        seu_usuario → seu usuário real
ssh seu_usuario@timetochoose.messehuambo.com

# Se usar porta diferente (ex: 2222):
ssh -p 2222 seu_usuario@timetochoose.messehuambo.com
```

### Passo 3: Digitar Senha
```
Quando pedir password, digitar sua senha Hostinger
(Não aparece caracteres, é normal - digitar mesmo assim)
```

### Passo 4: Você está dentro! 🎉

```bash
# Verificar presente
pwd
# Deve mostrar algo como: /home/seu_usuario

# Ir para pasta do projeto
cd public_html
pwd
# Deve mostrar: /home/seu_usuario/public_html
```

---

## 🍎 macOS / Linux - Terminal

```bash
# 1. Abrir Terminal
# Cmd + Space → digitar "terminal" → Enter

# 2. Conectar SSH
ssh seu_usuario@timetochoose.messehuambo.com

# 3. Digitar senha

# 4. Navegar
cd public_html
```

---

## ✅ Comandos para Rodar (Iguais em Todos OS)

Uma vez conectado ao SSH (você vê `seu_usuario@hostinger $`), rodar:

### 1. Verificar que está no lugar certo

```bash
pwd
# OUTPUT: /home/seu_usuario/public_html

ls -la
# OUTPUT: (deve ver src/, backend/, dist/, package.json, etc)
```

### 2. Instalar dependências (primeira vez)

```bash
npm install
# Vai baixar ~500MB em node_modules
# Demora 2-5 minutos
# Pressione Enter se pedir confirmação
```

### 3. **COMANDO MÁGICO** - Rodar Build!

```bash
npm run build

# OUTPUT ESPERADO:
# ✓ 123 modules transformed
# ✓ built in 1.45s
```

### 4. Verificar se `dist/` foi criado

```bash
ls -la dist/
# DEVE MOSTRAR:
# total 48
# assets/
# index.html
# .htaccess
# favicon.ico
# placeholder.svg
```

### 5. Garantir permissões do .htaccess

```bash
chmod 644 dist/.htaccess

# Verificar:
ls -l dist/.htaccess
# OUTPUT: "-rw-r--r--" = correto!
```

### 6. Sair do SSH

```bash
exit
# Ou Ctrl+D
```

---

## 🔍 Teste Completo - Fiz Build, E Agora?

### Abrir seu site no browser

```
https://timetochoose.messehuambo.com
```

### DevTools Check

1. Abrir DevTools: **F12**
2. Abrir aba: **Network**
3. Hard refresh: **Ctrl+Shift+R** (Windows) ou **Cmd+Shift+R** (Mac)
4. Procurar ficheiro que começa com `index-` e termina com `.js`
5. Clicar nele
6. Procurar "Content-Type" na secção "Response Headers"

**✅ Correto:**
```
Content-Type: application/javascript
Status Code: 200
```

**❌ Ainda errado:**
```
Content-Type: text/plain
Status Code: 200
```

Se ainda for `text/plain`, Hostinger PODE estar ignorando .htaccess.

---

## 🚀 RESUMO EM 6 LINHAS

```bash
ssh seu_usuario@timetochoose.messehuambo.com
# (digitar senha)

cd public_html
npm install
npm run build
chmod 644 dist/.htaccess
exit
```

**Depois:** Limpar cache browser + Hard refresh = ✅ Pronto!

---

## 🆘 Troubleshooting SSH

### Erro: "Connection refused"
- Verificar host/usuário/porta corretos
- Contactar Hostinger para confirmar que SSH está ativo

### Erro: "npm not found"
- SSH → rodar: `which npm`
- Se não achar:contactar Hostinger (Node.js pode não estar instalado)

### Erro: "Permission denied (publickey)"
- Usar password em vez de SSH key
- Ou resetar senha SSH em Hostinger

### Erro: "node_modules already exists"
- Sem problema, `npm install` vai atualizar
- Se quiser limpar: `rm -rf node_modules && npm install`

### Build fica lento / trava
- Parar com Ctrl+C
- Tentar again depois de alguns minutos
- Ou contactar Hostinger (pode estar sem recursos)

---

## 💾 .env Lembrete

Antes de fazer push para GitHub, certificar que `.env` não foi commitado:

```bash
# No SSH, verificar:
git status

# Se `.env` aparecer em "Changes to be committed", remover:
git reset HEAD .env

# Adicionar a .gitignore:
echo ".env" >> .gitignore

# Commit só dos outros ficheiros:
git add .
git commit -m "Build frontend para production"
git push origin main
```

---

## ✨ Após Build Bem-Sucedido

|   | Antes | Depois |
|---|-------|--------|
| Tela | ⚪ Branca | 🎨 Carregada |
| Console | ❌ Erro MIME | ✅ Sem erros |
| DevTools | `text/plain` | `application/javascript` |
| Status | 🔴 Broken | 🟢 Online |

---

**Status**: 🟡 Você tem os comandos prontos  
**Próximo**: SSH → Enter → npm install → npm run build → Done!  
**Tempo**: ~5 minutos (incluindo download)

🎉 Pronto para tentar?
