import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import AgendaView from './pages/AgendaView';
import NuevaCitaView from './pages/NuevaCitaView';
import BloqueosView from './pages/BloqueosView';
import BitacoraView from './pages/BitacoraView';
import { CITAS_INICIALES, BITACORA_INICIAL } from './data/mockData';
import { Bell } from 'lucide-react';

export default function App() {
  const [vistaActiva, setVistaActiva] = useState('agenda');
  const [citas, setCitas] = useState(CITAS_INICIALES);
  const [bloqueos, setBloqueos] = useState([]);
  const [bitacora, setBitacora] = useState(BITACORA_INICIAL);
  const [toast, setToast] = useState('');

  const mostrarNotificacion = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4500);
  };

  const agregarLog = (accion, detalle) => {
    const ahora = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const nuevoLog = {
      id: `LOG-${100 + bitacora.length + 1}`,
      fechaHora: ahora,
      usuario: 'Recepción / Coordinación (Demo)',
      accion,
      detalle,
    };
    setBitacora((prev) => [nuevoLog, ...prev]);
  };

  const handleRegistrarCita = (nuevaCita) => {
    setCitas((prev) => [nuevaCita, ...prev]);
    agregarLog(
      'CREACIÓN DE CITA',
      `Folio ${nuevaCita.folio} agendado para ${nuevaCita.paciente} (${nuevaCita.fecha} ${nuevaCita.hora} hrs, ${nuevaCita.consultorio}).`
    );
    mostrarNotificacion(`[Adapter Correo UMC] Confirmación enviada a ${nuevaCita.contacto} (Folio ${nuevaCita.folio}).`);
    setVistaActiva('agenda');
  };

  const handleCambiarEstado = (folio, nuevoEstado) => {
    setCitas((prev) =>
      prev.map((c) => (c.folio === folio ? { ...c, estado: nuevoEstado } : c))
    );
    agregarLog('CAMBIO DE ESTADO', `La cita ${folio} cambió a estado "${nuevoEstado}".`);
    mostrarNotificacion(`[Adapter Correo UMC] Aviso de actualización (${nuevoEstado}) enviado para cita ${folio}.`);
  };

  // Mejora HU-05: Reasignación rápida de cita afectada por bloqueo
  const handleReprogramarRapido = (folio) => {
    setCitas((prev) =>
      prev.map((c) =>
        c.folio === folio ? { ...c, hora: '13:00', estado: 'Confirmada' } : c
      )
    );
    agregarLog('REPROGRAMACIÓN ÁGIL', `Cita ${folio} reasignada a las 13:00 hrs y marcada como Confirmada.`);
    mostrarNotificacion(`[Adapter Correo UMC] Cita ${folio} reprogramada exitosamente a las 13:00 hrs.`);
  };

  const handleRegistrarBloqueo = (nuevoBloqueo) => {
    setBloqueos((prev) => [nuevoBloqueo, ...prev]);

    const afectadas = citas.filter(
      (c) =>
        (c.estado === 'Programada' || c.estado === 'Confirmada') &&
        c.profesionalId === nuevoBloqueo.profesionalId &&
        c.fecha === nuevoBloqueo.fecha &&
        c.hora >= nuevoBloqueo.horaInicio &&
        c.hora < nuevoBloqueo.horaFin
    );

    if (afectadas.length > 0) {
      const foliosAfectados = afectadas.map((a) => a.folio);
      setCitas((prev) =>
        prev.map((c) =>
          foliosAfectados.includes(c.folio)
            ? { ...c, estado: 'Requiere Reprogramación' }
            : c
        )
      );
      agregarLog(
        'BLOQUEO CON CHOQUE',
        `Bloqueo ${nuevoBloqueo.fecha} (${nuevoBloqueo.horaInicio}-${nuevoBloqueo.horaFin}). Citas afectadas: ${foliosAfectados.join(', ')}.`
      );
      mostrarNotificacion(`Alerta: ${afectadas.length} cita(s) marcadas para reprogramación y notificadas.`);
    } else {
      agregarLog(
        'BLOQUEO HORARIO',
        `Bloqueo registrado el ${nuevoBloqueo.fecha} (${nuevoBloqueo.horaInicio}-${nuevoBloqueo.horaFin}) sin citas afectadas.`
      );
    }

    return afectadas;
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar vistaActiva={vistaActiva} setVistaActiva={setVistaActiva} />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {toast && (
          <div className="mb-5 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 text-sm">
            <Bell className="w-4 h-4 text-sky-400 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {vistaActiva === 'agenda' && (
          <AgendaView
            citas={citas}
            onCambiarEstado={handleCambiarEstado}
            onReprogramarRapido={handleReprogramarRapido}
          />
        )}
        {vistaActiva === 'nueva' && (
          <NuevaCitaView citasExistentes={citas} onRegistrarCita={handleRegistrarCita} />
        )}
        {vistaActiva === 'bloqueos' && (
          <BloqueosView bloqueos={bloqueos} onRegistrarBloqueo={handleRegistrarBloqueo} />
        )}
        {vistaActiva === 'bitacora' && <BitacoraView registros={bitacora} />}
      </main>
    </div>
  );
}
