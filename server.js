const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const publicRoutes = require('./src/routes/publicRoutes');
const privateRoutes = require('./src/routes/privateRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Carpeta pública para archivos subidos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    ok: true,
    mensaje: 'API de clínica funcionando correctamente'
  });
});

// Rutas
app.use('/', publicRoutes);
app.use('/', privateRoutes);

// Middleware de errores
app.use((error, req, res, next) => {
  if (error) {
    return res.status(400).json({
      ok: false,
      mensaje: error.message
    });
  }
  next();
});

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({
    ok: false,
    mensaje: 'Ruta no encontrada'
  });
});

// Levantar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});