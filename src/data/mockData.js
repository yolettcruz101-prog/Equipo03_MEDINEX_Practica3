// Datos simulados alineados al SRS v1.0 de MEDINEX (sin expediente clínico)

export const SERVICIOS = [
  { id: 'SRV-01', nombre: 'Consulta General', duracionMin: 30 },
  { id: 'SRV-02', nombre: 'Nutrición Preventiva', duracionMin: 40 },
  { id: 'SRV-03', nombre: 'Psicología Preventiva', duracionMin: 50 },
  { id: 'SRV-04', nombre: 'Orientación Universitaria', duracionMin: 30 },
];

export const PROFESIONALES = [
  { id: 'PROF-01', nombre: 'Dra. Sofía Ramírez', servicioId: 'SRV-01', consultorio: 'Consultorio 1' },
  { id: 'PROF-02', nombre: 'Lic. Carlos Mendoza', servicioId: 'SRV-02', consultorio: 'Consultorio 2' },
  { id: 'PROF-03', nombre: 'Psic. Valeria Torres', servicioId: 'SRV-03', consultorio: 'Consultorio 3' },
  { id: 'PROF-04', nombre: 'Mtro. Jorge Castillo', servicioId: 'SRV-04', consultorio: 'Consultorio 1' },
];

export const CITAS_INICIALES = [
  {
    folio: 'MED-2026-001',
    matricula: '202245891',
    paciente: 'Ana Lucía Paredes',
    contacto: 'ana.paredes@alumno.umc.edu.mx',
    servicioId: 'SRV-01',
    profesionalId: 'PROF-01',
    fecha: '2026-11-30',
    hora: '09:00',
    consultorio: 'Consultorio 1',
    estado: 'Confirmada',
    canal: 'Portal Web'
  },
  {
    folio: 'MED-2026-002',
    matricula: '202311042',
    paciente: 'Diego Armando Reyes',
    contacto: 'diego.reyes@alumno.umc.edu.mx',
    servicioId: 'SRV-02',
    profesionalId: 'PROF-02',
    fecha: '2026-11-30',
    hora: '10:00',
    consultorio: 'Consultorio 2',
    estado: 'Programada',
    canal: 'Ventanilla'
  },
  {
    folio: 'MED-2026-003',
    matricula: 'TRAB-8841',
    paciente: 'Mtra. Elena Morales',
    contacto: 'emorales@umc.edu.mx',
    servicioId: 'SRV-03',
    profesionalId: 'PROF-03',
    fecha: '2026-11-30',
    hora: '11:00',
    consultorio: 'Consultorio 3',
    estado: 'Confirmada',
    canal: 'Portal Web'
  },
  {
    folio: 'MED-2026-004',
    matricula: '202139874',
    paciente: 'Luis Fernando Ortiz',
    contacto: 'luis.ortiz@alumno.umc.edu.mx',
    servicioId: 'SRV-01',
    profesionalId: 'PROF-01',
    fecha: '2026-11-30',
    hora: '10:00',
    consultorio: 'Consultorio 1',
    estado: 'Atendida',
    canal: 'Teléfono'
  }
];

export const BITACORA_INICIAL = [
  {
    id: 'LOG-101',
    fechaHora: '2026-11-28 08:42:15',
    usuario: 'Recepción (R. Sánchez)',
    accion: 'CREACIÓN DE CITA',
    detalle: 'Folio MED-2026-002 registrado para Diego Armando Reyes (2026-11-30 10:00).'
  },
  {
    id: 'LOG-102',
    fechaHora: '2026-11-28 09:15:03',
    usuario: 'Sistema (Portal Web)',
    accion: 'CONFIRMACIÓN',
    detalle: 'Cita MED-2026-001 cambió de Programada a Confirmada.'
  }
];
