import assert from 'node:assert/strict';
import {
  validarNuevaCita,
  reprogramarCitaSegura,
  generarContenidoCSV,
} from '../src/utils/validacionesAgenda.js';

const citasBase = [
  {
    folio: 'MED-2026-001',
    paciente: 'Ana Lucía Paredes',
    matricula: '202245891',
    fecha: '2026-11-30',
    hora: '09:00',
    consultorio: 'Consultorio 1',
    estado: 'Confirmada',
  },
  {
    folio: 'MED-2026-002',
    paciente: 'Diego Armando Reyes',
    matricula: '202311042',
    fecha: '2026-11-30',
    hora: '13:00',
    consultorio: 'Consultorio 1',
    estado: 'Programada',
  },
];

const bloqueosBase = [
  { fecha: '2026-11-30', hora: '12:00', consultorio: 'Consultorio 2' },
];

// CP-01: Registro válido sin conflictos (Partición válida)
const res1 = validarNuevaCita(citasBase, bloqueosBase, {
  paciente: 'Carlos Ruiz',
  matricula: '202400112',
  fecha: '2026-11-30',
  hora: '10:00',
  consultorio: 'Consultorio 1',
});
assert.equal(res1.valido, true, 'CP-01 falló: debería aceptar cita válida');

// CP-02: Rechazo por traslape exacto de consultorio y hora
const res2 = validarNuevaCita(citasBase, bloqueosBase, {
  paciente: 'Laura Gómez',
  matricula: '202400999',
  fecha: '2026-11-30',
  hora: '09:00',
  consultorio: 'Consultorio 1',
});
assert.equal(res2.valido, false, 'CP-02 falló: debería rechazar traslape');

// CP-03: Rechazo por horario bloqueado administrativamente
const res3 = validarNuevaCita(citasBase, bloqueosBase, {
  paciente: 'Sofía Méndez',
  matricula: '202400555',
  fecha: '2026-11-30',
  hora: '12:00',
  consultorio: 'Consultorio 2',
});
assert.equal(res3.valido, false, 'CP-03 falló: debería rechazar horario bloqueado');

// CP-04 (TDD DEF-001): Bloquear reprogramación rápida a las 13:00 si el consultorio ya está ocupado
const res4 = reprogramarCitaSegura(citasBase, bloqueosBase, 'MED-2026-001', '2026-11-30', '13:00');
assert.equal(res4.exito, false, 'CP-04 falló: DEF-001 no detectó traslape a las 13:00');
assert.match(res4.error, /DEF-001/, 'CP-04 falló: mensaje de error no identifica DEF-001');

// CP-05: Permitir reprogramación rápida cuando el consultorio está libre a las 13:00
const res5 = reprogramarCitaSegura(citasBase, bloqueosBase, 'MED-2026-001', '2026-12-01', '13:00');
assert.equal(res5.exito, true, 'CP-05 falló: debería permitir reprogramar en fecha libre');
assert.equal(res5.citas[0].hora, '13:00', 'CP-05 falló: hora no se actualizó a 13:00');

// CP-06: Generación estructural de CSV para bitácora de auditoría
const csv = generarContenidoCSV([
  { id: 'AUD-01', timestamp: '2026-12-02 10:00', accion: 'Alta de cita', folio: 'MED-2026-001', usuario: 'Recepción' },
]);
assert.ok(csv.includes('ID_Evento,Fecha_Hora,Accion,Folio_Afectado,Usuario'), 'CP-06 falló: falta encabezado CSV');
assert.ok(csv.includes('"Alta de cita"'), 'CP-06 falló: falta registro formateado');

console.log('SUITE AUTOMATIZADA MEDINEX P5: 6/6 PRUEBAS UNITARIAS (CP-01 a CP-06) APROBADAS.');