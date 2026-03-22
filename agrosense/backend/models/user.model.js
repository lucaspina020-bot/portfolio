// agrosense/backend/models/user.model.js
const { db } = require('../database/db');
const UserModel = {
  findByEmail: email => new Promise((res,rej) => db.get('SELECT * FROM users WHERE email=?',[email.toLowerCase().trim()],(e,r)=>e?rej(e):res(r||null))),
  findById: id => new Promise((res,rej) => db.get('SELECT id,name,email,role,created_at,last_login FROM users WHERE id=?',[id],(e,r)=>e?rej(e):res(r||null))),
  create: ({name,email,password,role='user'}) => new Promise((res,rej) => db.run('INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)',[name.trim(),email.toLowerCase().trim(),password,role],function(e){e?rej(e):res(this.lastID)})),
  updateLastLogin: id => new Promise((res,rej) => db.run("UPDATE users SET last_login=datetime('now') WHERE id=?",[id],e=>e?rej(e):res())),
};
module.exports = UserModel;
