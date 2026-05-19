const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/habilidades.controller');

router.get('/',      ctrl.list);
router.get('/:id',   ctrl.show);
router.post('/',     ctrl.create);
router.put('/:id',   ctrl.update);
router.delete('/:id', ctrl.destroy);

module.exports = router;