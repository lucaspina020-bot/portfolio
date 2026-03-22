// agrosense/backend/controllers/auth.controller.js
const bcrypt    = require('bcryptjs');
const jwt       = require('jsonwebtoken');
const UserModel = require('../models/user.model');
const SECRET    = process.env.JWT_SECRET || 'agrosense_dev_secret';

async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    if (await UserModel.findByEmail(email)) return res.status(409).json({ success:false, message:'E-mail já cadastrado.' });
    const hash = await bcrypt.hash(password, 12);
    const id   = await UserModel.create({ name, email, password:hash });
    const token = jwt.sign({ id, role:'user' }, SECRET, { expiresIn:'24h' });
    res.status(201).json({ success:true, message:'Cadastrado!', token, user:{ id, name, email, role:'user' } });
  } catch(e) { res.status(500).json({ success:false, message:'Erro interno.' }); }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findByEmail(email);
    if (!user || !await bcrypt.compare(password, user.password))
      return res.status(401).json({ success:false, message:'E-mail ou senha incorretos.' });
    await UserModel.updateLastLogin(user.id);
    const token = jwt.sign({ id:user.id, role:user.role }, SECRET, { expiresIn:'24h' });
    res.json({ success:true, token, user:{ id:user.id, name:user.name, email:user.email, role:user.role } });
  } catch(e) { res.status(500).json({ success:false, message:'Erro interno.' }); }
}

function me(req, res) { res.json({ success:true, user:req.user }); }

module.exports = { register, login, me };
