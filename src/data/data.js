const pacientes = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    edad: 35,
    diagnostico: 'Hipertensión'
  },
  {
    id: 2,
    nombre: 'María González',
    edad: 28,
    diagnostico: 'Migraña'
  },
  {
    id: 3,
    nombre: 'Carlos Rojas',
    edad: 42,
    diagnostico: 'Diabetes tipo 2'
  }
];

const medicos = [
  {
    id: 1,
    nombre: 'Dra. Ana Torres',
    especialidad: 'Medicina General'
  },
  {
    id: 2,
    nombre: 'Dr. Luis Herrera',
    especialidad: 'Neurología'
  },
  {
    id: 3,
    nombre: 'Dra. Camila Soto',
    especialidad: 'Endocrinología'
  }
];

const usuarios = [
  {
    id: 1,
    username: 'admin',
    password: '1234',
    rol: 'administrador'
  }
];

const archivos = [];

module.exports = {
  pacientes,
  medicos,
  usuarios,
  archivos
};