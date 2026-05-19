require('dotenv').config();

const express = require('express');
const { sequelize } = require('../models');

const authRouter      = require('./routes/auth');
const personajesRouter  = require('./routes/personajes');
const usuariosRouter    = require('./routes/usuarios');
const habilidadesRouter = require('./routes/habilidades');

const requestLogger = require('./middlewares/requestLogger');
const sanitizeIds   = require('./middlewares/sanitizeIds');
const authJwt       = require('./middlewares/authJwt');
const requireRole   = require('./middlewares/requireRole');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});
app.use(requestLogger);
app.use(sanitizeIds);

app.use('/api',            authRouter);       
app.get('/authors', (req, res) => {
  res.json([
    { nombre: 'Amelyn', codigo: '339148' },
    { nombre: 'Ethian', codigo: '352225' },
  ]);
});                       // /api/login y /api/me (públicas)
app.use('/api/personajes', authJwt, personajesRouter);              // protegida
app.use('/api/habilidades', authJwt, habilidadesRouter);            // protegida
app.use('/api/usuarios',   authJwt, requireRole('ADMIN'), usuariosRouter); // solo ADMIN

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

(async () => {
  await sequelize.authenticate();
  app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
})();
