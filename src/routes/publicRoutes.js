const express = require('express');
const jwt = require('jsonwebtoken');
const { usuarios } = require('../data/data');

const router = express.Router();

// Endpoint público: acerca
router.get('/acerca', (req, res) => {
  res.json({
    ok: true,
    api: 'API REST Centro Médico',
    descripcion: 'Permite gestionar pacientes, médicos y exámenes clínicos.',
    tecnologia: 'Node.js + Express + JWT + Multer',
    autor: 'Proyecto académico'
  });
});

// Endpoint público: login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Debe enviar username y password'
    });
  }

  const usuarioEncontrado = usuarios.find(
    (u) => u.username === username && u.password === password
  );

  if (!usuarioEncontrado) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Credenciales incorrectas'
    });
  }

  const token = jwt.sign(
    {
      id: usuarioEncontrado.id,
      username: usuarioEncontrado.username,
      rol: usuarioEncontrado.rol
    },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );

  res.json({
    ok: true,
    mensaje: 'Login exitoso',
    token
  });
});

module.exports = router;