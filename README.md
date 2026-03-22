# 🚀 Portfólio — Lucas Bittencourt de Oliveira Pina

**16 anos · Nova Andradina, MS · IFMS Informática**

---

## ▶️ Como abrir (sem npm, sem servidor)

### ✅ Opção 1 — Live Server no VSCode (recomendado)
1. Abra a pasta `portfolio` no **VSCode**
2. Instale a extensão **Live Server**
3. Clique com botão direito em `login.html` → **Open with Live Server**
4. Abre em `http://127.0.0.1:5500/login.html`

### 🖥️ Opção 2 — npm (terminal)
```powershell
cd portfolio
npm install
npm run dev
# Acesse: http://localhost:3000/login.html
```

> ⚠️ **Nunca abra os arquivos com duplo clique** — o `file://` não funciona corretamente com JS entre páginas.

---

## 🔐 Login

| Campo  | Opção 1                              | Opção 2              |
|--------|--------------------------------------|----------------------|
| E-mail | lucaspina020@gmail.com               | admin@portfolio.dev  |
| Senha  | Lucas@2025                           | Admin@2025           |

Ou crie sua própria conta na aba **Cadastrar**.

---

## 📁 Estrutura

```
portfolio/
├── login.html        ← Entrar aqui primeiro
├── index.html        ← Início (protegido por login)
├── about.html        ← Sobre mim
├── projects.html     ← Projetos
├── contact.html      ← Contato
│
├── css/
│   ├── global.css    ← Tokens, reset, animações
│   ├── layout.css    ← Header, nav, footer
│   ├── components.css← Botões, cards, timeline, modal
│   └── pages.css     ← Hero, login, seções específicas
│
├── js/
│   ├── main.js       ← Scroll reveal, modal PDF, transições
│   ├── navigation.js ← Menu mobile
│   ├── animations.js ← Typing effect, parallax
│   └── projects.js   ← Carrega e renderiza cards do JSON
│
├── data/
│   └── projects.json ← Edite aqui para adicionar projetos
│
├── assets/
│   └── docs/         ← Coloque os PDFs aqui:
│       ├── Resumo_Gerencia_de_processos.pdf
│       ├── Relatorio_Processos.pdf
│       └── Banner_Processos.pdf
│
└── agrosense/        ← Projeto AgroSense completo
    ├── frontend/     ← Abre sem backend (usa localStorage)
    │   └── pages/
    │       ├── login.html       (admin@agrosense.dev / Admin@2025)
    │       ├── dashboard.html
    │       └── monitoramento.html
    └── backend/      ← Node.js (opcional, só para BD real)
        └── (cd agrosense && npm install && npm run dev)
```

---

## 📄 Adicionar foto de perfil

Coloque sua foto como `assets/images/avatar.jpg` e em `index.html` substitua:
```html
<div class="av-emoji">👨‍💻</div>
```
Por:
```html
<img src="assets/images/avatar.jpg" alt="Lucas Pina"/>
```

---

*© 2025 Lucas Bittencourt de Oliveira Pina · Nova Andradina, MS*
