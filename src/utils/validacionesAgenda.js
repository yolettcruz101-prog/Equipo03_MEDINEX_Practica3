/**
 * Módulo de reglas de negocio y validación de agenda - MEDINEX v1.1 (Práctica 5)
 * Refactorizado para eliminar duplicación de validación de traslapes entre creación y reprogramación.
 */

export function existeTraslapeHorario(citas, nuevaCita, ignorarFolio = null) {
  return citas.some(
    (c) =>
      c.folio !== ignorarFolio &&
      c.estado !== 'Cancelada' &&
      c.fecha === nuevaCita.fecha &&
      c.hora === nuevaCita.hora &&
      c.consultorio === nuevaCita.consultorio
  );
}

export function validarNuevaCita(citas, bloqueos, datos) {
  if (!datos.paciente || !datos.matricula || !datos.fecha || !datos.hora || !datos.consultorio) {
    return { valido: false, error: 'Todos los campos obligatorios deben completarse.' };
  }

  const horarioBloqueado = bloqueos.some(
    (b) =>
      b.fecha === datos.fecha &&
      b.hora === datos.hora &&
      (b.consultorio === datos.consultorio || b.consultorio === 'Todos')
  );

  if (horarioBloqueado) {
    return { valido: false, error: 'El horario seleccionado está bloqueado administrativamente.' };
  }

  if (existeTraslapeHorario(citas, datos)) {
    return { valido: false, error: 'Conflicto de horario: el consultorio ya tiene una cita activa.' };
  }

  return { valido: true, error: null };
}

export function reprogramarCitaSegura(citas, bloqueos, folio, nuevaFecha, nuevaHora = '13:00') {
  const citaObjetivo = citas.find((c) => c.folio === folio);
  if (!citaObjetivo) {
    return { exito: false, error: 'Folio de cita no encontrado.', citas };
  }

  if (citaObjetivo.estado === 'Cancelada' || citaObjetivo.estado === 'Atendida') {
    return { exito: false, error: 'No se puede reprogramar una cita atendida o cancelada.', citas };
  }

  const propuesta = { ...citaObjetivo, fecha: nuevaFecha, hora: nuevaHora };

  const bloqueado = bloqueos.some(
    (b) =>
      b.fecha === propuesta.fecha &&
      b.hora === propuesta.hora &&
      (b.consultorio === propuesta.consultorio || b.consultorio === 'Todos')
  );

  if (bloqueado) {
    return { exito: false, error: 'El horario destino (13:00) tiene un bloqueo administrativo.', citas };
  }

  if (existeTraslapeHorario(citas, propuesta, folio)) {
    return {
      exito: false,
      error: `Conflicto DEF-001 prevenido: ${propuesta.consultorio} ya está ocupado a las ${nuevaHora}.`,
      citas,
    };
  }

  const citasActualizadas = citas.map((c) =>
    c.folio === folio ? { ...c, fecha: nuevaFecha, hora: nuevaHora, estado: 'Confirmada' } : c
  );

  return { exito: true, error: null, citas: citasActualizadas };
}

export function generarContenidoCSV(bitacora) {
  const encabezados = ['ID_Evento', 'Fecha_Hora', 'Accion', 'Folio_Afectado', 'Usuario'];
  const filas = bitacora.map((item) =>
    [item.id, item.timestamp, `"${item.accion}"`, item.folio, item.usuario].join(',')
  );
  return [encabezados.join(','), ...filas].join('\n');
}