// agrosense/backend/routes/auth.routes.js
const express     = require('express');
const rateLimit   = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
const AuthCtrl    = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth.middleware');
const router      = express.Router();

const limiter = rateLimit({ windowMs:15*60*1000, max:5, message:{success:false,message:'Muitas tentativas. Aguarde 15 min.'} });
const validate = (req,res,next) => { const e=validationResult(req); if(!e.isEmpty()) return res.status(422).json({success:false,message:e.array()[0].msg}); next(); };

router.post('/register', limiter,
  [body('name').trim().isLength({min:2}),body('email').isEmail().normalizeEmail(),body('password').isLength({min:8}).matches(/[A-Z]/).matches(/[0-9]/)],
  validate, AuthCtrl.register);
router.post('/login', limiter,
  [body('email').isEmail().normalizeEmail(),body('password').notEmpty()],
  validate, AuthCtrl.login);
router.get('/me', authenticate, AuthCtrl.me);

module.exports = router;
