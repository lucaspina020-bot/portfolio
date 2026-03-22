// agrosense/backend/server.js
require('dotenv').config({ path: require('path').join(__dirname,'../.env') });
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const { initDatabase, seedAdmin } = require('./database/db');
const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin:['http://localhost:5500','http://127.0.0.1:5500','null'], methods:['GET','POST','PUT','DELETE'], allowedHeaders:['Content-Type','Authorization'] }));
app.use(express.json());
app.use(express.static(path.join(__dirname,'../frontend')));

app.use('/api/auth',    require('./routes/auth.routes'));
app.use('/api/animals', require('./routes/animals.routes'));
app.get('/api/health',  (req,res) => res.json({ success:true, message:'AgroSense API OK', ts:new Date() }));
app.get('/',            (req,res) => res.redirect('/pages/login.html'));
app.use('/api/*',       (req,res) => res.status(404).json({ success:false, message:'Rota não encontrada.' }));

async function start() {
  await initDatabase();
  await seedAdmin();
  app.listen(PORT, () => {
    console.log(`\n🐄 AgroSense Backend rodando em http://localhost:${PORT}`);
    console.log('   POST /api/auth/register  |  POST /api/auth/login  |  GET /api/animals\n');
  });
}
start();
