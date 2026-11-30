// Pruebas unitarias y de regresión ejecutables con Node.js nativo: node tests/validaciones.test.mjs
import assert from 'node:assert/strict';

function validarDisponibilidad(citasExistentes, nuevaCita, profesionales) {
  const prof = profesionales.find((p) => p.id === nuevaCita.profesionalId);
  const choque = citasExistentes.find(
    (c) =>
      c.estado !== 'Cancelada' &&
      c.fecha === nuevaCita.fecha &&
      c.hora === nuevaCita.hora &&
      (c.profesionalId === nuevaCita.profesionalId || c.consultorio === prof?.consultorio)
  );
  return !choque;
}

function filtrarCitas(citas, texto, estado) {
  return citas.filter((c) => {
    const matchTexto = c.paciente.toLowerCase().includes(texto.toLowerCase()) || c.folio.toLowerCase().includes(texto.toLowerCase());
    const matchEstado = estado === 'TODOS' || c.estado === estado;
    return matchTexto && matchEstado;
  });
}

const profesionalesMock = [
  { id: 'PROF-01', nombre: 'Dra. Sofía Ramírez', consultorio: 'Consultorio 1' },
  { id: 'PROF-04', nombre: 'Mtro. Jorge Castillo', consultorio: 'Consultorio 1' },
];

const citasMock = [
  { folio: 'MED-001', paciente: 'Ana Paredes', profesionalId: 'PROF-01', consultorio: 'Consultorio 1', fecha: '2026-11-30', hora: '09:00', estado: 'Confirmada' }
];

// CP-01 (Negativo / Frontera AC-01): Bloquear consultorio compartido ocupado
assert.equal(
  validarDisponibilidad(citasMock, { profesionalId: 'PROF-04', fecha: '2026-11-30', hora: '09:00' }, profesionalesMock),
  false,
  'CP-01 falló: debía detectar choque de Consultorio 1 compartido'
);

// CP-02 (Aceptación HU-05): Búsqueda sin coincidencias retorna arreglo vacío
assert.equal(filtrarCitas(citasMock, 'INEXISTENTE', 'TODOS').length, 0, 'CP-02 falló: debía retornar 0 coincidencias');

// CP-03 (Regresión RF-01): Horario libre permite registro válido
assert.equal(
  validarDisponibilidad(citasMock, { profesionalId: 'PROF-01', fecha: '2026-11-30', hora: '12:00' }, profesionalesMock),
  true,
  'CP-03 falló: debía permitir horario disponible'
);

console.log('TODAS LAS PRUEBAS (CP-01, CP-02, CP-03) PASARON EXITOSAMENTE.');
