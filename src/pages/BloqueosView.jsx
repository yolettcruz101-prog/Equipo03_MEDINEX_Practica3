import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle } from 'lucide-react';
import { PROFESIONALES } from '../data/mockData';

export default function BloqueosView({ bloqueos, onRegistrarBloqueo }) {
  const [profesionalId, setProfesionalId] = useState('PROF-01');
  const [fecha, setFecha] = useState('2026-11-30');
  const [horaInicio, setHoraInicio] = useState('09:00');
  const [horaFin, setHoraFin] = useState('11:00');
  const [motivo, setMotivo] = useState('Capacitación institucional');
  const [resultado, setResultado] = useState(null);

  // Funcionalidad 3: Registro de bloqueo horario y detección automática de citas en choque (RF-02)
  const handleAplicarBloqueo = (e) => {
    e.preventDefault();
    if (horaInicio >= horaFin) {
      alert('La hora de inicio debe ser menor a la hora de fin.');
      return;
    }

    const citasAfectadas = onRegistrarBloqueo({
      profesionalId,
      fecha,
      horaInicio,
      horaFin,
      motivo,
    });

    setResultado({
      cantidad: citasAfectadas.length,
      folios: citasAfectadas.map((c) => c.folio),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Gestión de Bloqueos de Agenda</h2>
        <p className="text-sm text-slate-500">
          Suspensión temporal de disponibilidad y detección de citas afectadas para reprogramación (RF-02)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleAplicarBloqueo} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-semibold text-slate-800 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-600" /> Nuevo Bloqueo de Horario
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Profesional</label>
            <select
              value={profesionalId}
              onChange={(e) => setProfesionalId(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
            >
              {PROFESIONALES.map((p) => (
                <option key={p.id} value={p.id}>{p.nombre} ({p.consultorio})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Fecha</label>
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-2.5 py-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Hora Inicio</label>
              <select
                value={horaInicio}
                onChange={(e) => setHoraInicio(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-2.5 py-2"
              >
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="12:00">12:00</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Hora Fin</label>
              <select
                value={horaFin}
                onChange={(e) => setHoraFin(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-2.5 py-2"
              >
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="12:00">12:00</option>
                <option value="14:00">14:00</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Motivo Administrativo</label>
            <input
              type="text"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium text-sm py-2.5 rounded-lg transition"
          >
            Registrar Bloqueo y Evaluar Impacto
          </button>

          {resultado && (
            <div className={`p-3 rounded-lg border text-sm ${resultado.cantidad > 0 ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-emerald-50 border-emerald-300 text-emerald-900'}`}>
              {resultado.cantidad > 0 ? (
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>¡Choque detectado!</strong> Se marcaron <strong>{resultado.cantidad}</strong> cita(s) como <em>Requiere Reprogramación</em> ({resultado.folios.join(', ')}) y se notificó a Recepción.
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Bloqueo aplicado sin conflictos con citas existentes.</span>
                </div>
              )}
            </div>
          )}
        </form>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-semibold text-slate-800">Bloqueos Activos Registrados</h3>
          {bloqueos.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">No hay bloqueos registrados en la sesión.</p>
          ) : (
            <ul className="divide-y divide-slate-200 text-sm">
              {bloqueos.map((b, i) => {
                const prof = PROFESIONALES.find((p) => p.id === b.profesionalId)?.nombre;
                return (
                  <li key={i} className="py-3">
                    <div className="font-semibold text-slate-800">{prof}</div>
                    <div className="text-xs text-slate-600">
                      {b.fecha} · {b.horaInicio} a {b.horaFin} hrs — <span className="italic">{b.motivo}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
