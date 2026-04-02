const express = require('express');
const verificarToken = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { pacientes, medicos, archivos } = require('../data/data');

const router = express.Router();

// Todas las rutas de este archivo quedarán protegidas
router.use(verificarToken);

// Endpoint privado: listar pacientes
router.get('/pacientes', (req, res) => {
  res.json({
    ok: true,
    usuario: req.usuario.username,
    total: pacientes.length,
    pacientes
  });
});

// Endpoint privado: listar médicos
router.get('/medicos', (req, res) => {
  res.json({
    ok: true,
    usuario: req.usuario.username,
    total: medicos.length,
    medicos
  });
});

// Endpoint privado: subir exámenes PDF
router.post('/examenes', upload.single('archivo'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Debe enviar un archivo PDF'
    });
  }

  const nuevoArchivo = {
    id: archivos.length + 1,
    nombreOriginal: req.file.originalname,
    nombreGuardado: req.file.filename,
    ruta: req.file.path,
    usuario: req.usuario.username,
    fechaSubida: new Date().toISOString()
  };

  archivos.push(nuevoArchivo);

  res.status(201).json({
    ok: true,
    mensaje: 'Archivo PDF subido correctamente',
    archivo: nuevoArchivo
  });
});

// Endpoint privado: listar archivos subidos
router.get('/archivos', (req, res) => {
  res.json({
    ok: true,
    total: archivos.length,
    archivos
  });
});

module.exports = router;