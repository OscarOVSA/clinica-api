const multer = require('multer');
const path = require('path');

// Configuración de almacenamiento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const nombreUnico = Date.now() + path.extname(file.originalname);
    cb(null, nombreUnico);
  }
});

// Filtro para permitir solo PDF
const fileFilter = (req, file, cb) => {
  const extensionValida = path.extname(file.originalname).toLowerCase() === '.pdf';
  const mimeValido = file.mimetype === 'application/pdf';

  if (extensionValida && mimeValido) {
    cb(null, true);
  } else {
    cb(new Error('Solo se permiten archivos PDF'), false);
  }
};

const upload = multer({
  storage,
  fileFilter
});

module.exports = upload;