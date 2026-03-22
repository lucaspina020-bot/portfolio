// agrosense/backend/routes/animals.routes.js
const express  = require('express');
const Ctrl     = require('../controllers/animals.controller');
const { authenticate, requireAdmin } = require('../middleware/auth.middleware');
const router   = express.Router();
router.use(authenticate);
router.get('/',     Ctrl.list);
router.get('/:id',  Ctrl.getOne);
router.post('/',    requireAdmin, Ctrl.create);
router.put('/:id',  requireAdmin, Ctrl.update);
router.delete('/:id', requireAdmin, Ctrl.remove);
module.exports = router;
