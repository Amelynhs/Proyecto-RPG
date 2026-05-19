'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface) {
    const SALT_ROUNDS = 10;

    await queryInterface.bulkInsert('Usuarios', [
      {
        nombre:    'Administrador',
        correo:    'admin@juego.com',
        contrasena: '',
        username:  'admin',
        password:  await bcrypt.hash('admin123', SALT_ROUNDS),
        role:      'ADMIN',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        nombre:    'Usuario Normal',
        correo:    'user@juego.com',
        contrasena: '',
        username:  'user',
        password:  await bcrypt.hash('user123', SALT_ROUNDS),
        role:      'USER',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Usuarios', {
      username: ['admin', 'user']
    });
  }
};
