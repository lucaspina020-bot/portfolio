# 🐄 AgroSense — Backend Node.js

## Como rodar o backend

```powershell
cd portfolio/agrosense
cp .env.example .env
npm install
npm run dev
# Backend: http://localhost:3000
```

## Credenciais padrão
- **Admin:** admin@agrosense.dev / Admin@2025

## Rotas da API
| Método | Rota | Auth |
|--------|------|------|
| POST | /api/auth/register | — |
| POST | /api/auth/login | — |
| GET  | /api/auth/me | JWT |
| GET  | /api/animals | JWT |
| POST | /api/animals | JWT + Admin |
| PUT  | /api/animals/:id | JWT + Admin |
| DELETE | /api/animals/:id | JWT + Admin |

> O frontend (login, dashboard, monitoramento) funciona **sem** o backend, usando localStorage.
> O backend só é necessário para persistência real em banco de dados.
