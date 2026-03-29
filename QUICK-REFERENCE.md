# ⚡ QUICK REFERENCE - Copiar & Colar

## 🎯 O Problema
Hostinger clonaram seu repositório mas **NÃO compilaram o frontend**.
Resultado: tentando servir `/src/main.tsx` como módulo JavaScript → "text/plain" → tela branca.

## ✅ A Solução
Fazer build via SSH em **2 minutos**.

---

## 🚀 COPIAR EXACTAMENTE ISTO:

### Passo 1: Terminal (Windows PowerShell ou Mac/Linux Terminal)

```bash
ssh seu_usuario@timetochoose.messehuambo.com
```

Cole no terminal e pressione **Enter**.  
Quando pedir password, **digite sua senha** (não aparece os caracteres).

### Passo 2: Rodar TODOS os comandos abaixo (um por um)

```bash
cd public_html
```
Pressione Enter. Aguarde indicador `$`.

---

```bash
npm install
```
Pressione Enter. Vai demorar 2-5 minutos.  
Deixe rodar até voltar o indicador `$`.

---

```bash
npm run build
```
Pressione Enter. Aguarde até ver:
```
✓ 123 modules transformed
✓ built in 1.45s
```

---

```bash
chmod 644 dist/.htaccess
```
Pressione Enter.

---

```bash
exit
```
Pressione Enter para sair.

---

## 🔍 Testar No Browser

1. **Limpar cache:**
   - Abrir DevTools: **F12**
   - Clica no botão de Settings (⚙️ canto superior direito)
   - Ligar: **"Disable cache (while DevTools open)"**

2. **Hard refresh:**
   - **Ctrl+Shift+R** (Windows)
   - **Cmd+Shift+R** (Mac)

3. **Verificar:**
   - Na aba "Network"
   - Procurar pelo ficheiro que começa com `index-` e termina com `.js`
   - Clicar nele
   - Procurar "Response Headers"
   - Procurar linha: `Content-Type: application/javascript`

✅ **Se diz `application/javascript`** → PRONTO! Tela branca sumiu! 🎉

❌ **Se ainda diz `text/plain`** → Ir para troubleshooting embaixo

---

## 🆘 Se Não Funcionar

### Verificar que `dist/` foi criado

```bash
ssh seu_usuario@timetochoose.messehuambo.com
cd public_html
ls -la dist/
```

Deve mostrar:
```
assets/
index.html
.htaccess
```

Se não existe `assets/` ou `index.html`, **build falhou**.

---

### Contactar Hostinger

Se `dist/` existe mas ainda diz `text/plain`:

Abrir ticket Hostinger e enviar:

```
Assunto: JavaScript files served as text/plain

Description:
Project: React + Vite in /public_html/dist/
Error: Files in /dist/assets/*.js returning Content-Type: text/plain 
Expected: Content-Type: application/javascript

Attempted:
- Added .htaccess with AddType application/javascript .js
- Files were built with npm run build
- Assets exist in /public_html/dist/assets/

Please confirm:
1. mod_rewrite is enabled
2. mod_mime is enabled
3. .htaccess is being respected
4. Can you force MIME type for .js files?

.htaccess location: /public_html/dist/.htaccess
```

Anexe screenshot do DevTools mostrando Content-Type: text/plain.

---

## 🆗 Variáveis de Ambiente

Depois de fazer build, **MUITO IMPORTANTE**:

### Verificar .env em Hostinger

```bash
ssh seu_usuario@timetochoose.messehuambo.com
cd public_html
cat .env | grep VITE
```

Deve ter:
```
VITE_API_URL=https://timetochoose.messehuambo.com/api/v1
VITE_BACKEND_URL=https://timetochoose.messehuambo.com
```

Se não corresponder, editar:
```bash
nano .env
```

Procurar e mudar para valores correctos.  
Depois: **Ctrl+O → Enter → Ctrl+X** para sair.

---

## 📋 Checklist

- [ ] Conectei via SSH: ✅ `ssh seu_usuario@...`
- [ ] Rodei: ✅ `npm install`
- [ ] Rodei: ✅ `npm run build`
- [ ] Rodei: ✅ `chmod 644 dist/.htaccess`
- [ ] Saí: ✅ `exit`
- [ ] Fiz hard refresh: ✅ **Ctrl+Shift+R**
- [ ] Verifiquei DevTools → Network → Content-Type
- [ ] ✅ Aparece `application/javascript`

---

## 🎁 Pro Tips

1. **Precisa rodagir build novamente depois de mudar código?**
   ```bash
   cd public_html
   npm run build
   ```
   Depois hard refresh no browser.

2. **Cometeu erro no SSH?**
   ```bash
   history
   ```
   Mostra histórico de comandos.

3. **Quer ver ficheiros compilados?**
   ```bash
   ls -lh dist/assets/
   ```

4. **Quer fazer git commit depois?**
   ```bash
   git add package-lock.json
   git commit -m "Build frontend for production"
   git push origin main
   ```

---

## ⏱️ Tempo Estimado

| Etapa | Tempo |
|-------|-------|
| SSH Connect | 30 seg |
| npm install | 3-5 min |
| npm run build | 30-60 seg |
| chmod | 10 seg |
| Exit | 5 seg |
| **TOTAL** | **4-7 minutos** |

---

## 🎉 Espera-se que Depois

```
Antes              Depois
❌ Tela branca    ✅ Site carrega
❌ MIME text/plain ✅ MIME application/javascript
❌ Console errors  ✅ Console limpo
❌ assets 404      ✅ assets carregam
```

---

**Dúvidas?** Consulte os guias:
- [SSH-SETUP-PT.md](SSH-SETUP-PT.md) - Detalhado
- [ACAO-IMEDIATA.md](ACAO-IMEDIATA.md) - 3 opções
- [DIAGNOSTICO-MIME-ERROR.md](DIAGNOSTICO-MIME-ERROR.md) - Entender problema

**Bom luck! 🍀**
