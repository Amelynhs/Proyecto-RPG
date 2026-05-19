const express = require('express');
const { Usuario, Perfil, Personaje } = require('../../models');
 
const router = express.Router();
 
// GET /api/usuarios
router.get('/', async (req, res, next) => {
  try {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
  } catch (err) {
    next(err);
  }
});
 
// GET /api/usuarios/:id/personajes
router.get('/:id/personajes', async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id, {
      include: {
        model: Perfil,
        include: [Personaje]
      }
    });
 
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
 
    res.json(usuario);
  } catch (err) {
    next(err);
  }
});
 
module.exports = router;