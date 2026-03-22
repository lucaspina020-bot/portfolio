// agrosense/backend/controllers/animals.controller.js
const { db } = require('../database/db');
const list   = (req,res) => db.all('SELECT * FROM animals ORDER BY tag',[],  (e,r)=>e?res.status(500).json({success:false,message:e.message}):res.json({success:true,data:r}));
const getOne = (req,res) => db.get('SELECT * FROM animals WHERE id=?',[req.params.id],(e,r)=>e?res.status(500).json({success:false,message:e.message}):r?res.json({success:true,data:r}):res.status(404).json({success:false,message:'Não encontrado.'}));
const create = (req,res) => {
  const {tag,name,breed,weight,temperature,humidity,status,lat,lng}=req.body;
  if(!tag) return res.status(400).json({success:false,message:'TAG obrigatória.'});
  db.run('INSERT INTO animals(tag,name,breed,weight,temperature,humidity,status,lat,lng) VALUES(?,?,?,?,?,?,?,?,?)',[tag,name,breed,weight,temperature,humidity,status||'normal',lat,lng],function(e){
    if(e) return res.status(e.message.includes('UNIQUE')?409:500).json({success:false,message:e.message});
    res.status(201).json({success:true,message:'Cadastrado!',id:this.lastID});
  });
};
const update = (req,res) => {
  const {tag,name,breed,weight,temperature,humidity,status,lat,lng}=req.body;
  db.run("UPDATE animals SET tag=?,name=?,breed=?,weight=?,temperature=?,humidity=?,status=?,lat=?,lng=?,updated_at=datetime('now') WHERE id=?",[tag,name,breed,weight,temperature,humidity,status,lat,lng,req.params.id],function(e){
    if(e) return res.status(500).json({success:false,message:e.message});
    if(!this.changes) return res.status(404).json({success:false,message:'Não encontrado.'});
    res.json({success:true,message:'Atualizado!'});
  });
};
const remove = (req,res) => db.run('DELETE FROM animals WHERE id=?',[req.params.id],function(e){
  if(e) return res.status(500).json({success:false,message:e.message});
  if(!this.changes) return res.status(404).json({success:false,message:'Não encontrado.'});
  res.json({success:true,message:'Removido.'});
});
module.exports = { list, getOne, create, update, remove };
