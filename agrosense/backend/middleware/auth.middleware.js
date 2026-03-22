// agrosense/backend/middleware/auth.middleware.js
const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model');
const SECRET = process.env.JWT_SECRET || 'agrosense_dev_secret';

async function authenticate(req, res, next) {
  try {
    const h = req.headers.authorization;
    if (!h?.startsWith('Bearer ')) return res.status(401).json({ success:false, message:'Token não fornecido.' });
    let decoded;
    try { decoded = jwt.verify(h.split(' ')[1], SECRET); }
    catch(e) { return res.status(401).json({ success:false, message: e.name==='TokenExpiredError'?'Sessão expirada.':'Token inválido.' }); }
    const user = await UserModel.findById(decoded.id);
    if (!user) return res.status(401).json({ success:false, message:'Usuário não encontrado.' });
    req.user = user; next();
  } catch(e) { res.status(500).json({ success:false, message:'Erro de autenticação.' }); }
}

function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ success:false, message:'Acesso restrito a administradores.' });
  next();
}

module.exports = { authenticate, requireAdmin };
