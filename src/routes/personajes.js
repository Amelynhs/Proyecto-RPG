const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/personajes.controller');
const { createRules, handleValidationErrors } = require('../validators/personaje.validator');

router.get('/',                         ctrl.list);
router.get('/:id',                      ctrl.show);
router.post('/',    createRules, handleValidationErrors, ctrl.create);
router.put('/:id',  createRules, handleValidationErrors, ctrl.update);
router.delete('/:id',                   ctrl.destroy);
router.post('/:id/habilidades',         ctrl.addHabilidad);
router.delete('/:idP/habilidades/:idH', ctrl.removeHabilidad);

module.exports = router;