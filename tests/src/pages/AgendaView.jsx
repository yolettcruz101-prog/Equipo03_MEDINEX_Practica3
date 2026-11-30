import React, { useState } from 'react';
import { Search, CheckCircle, XCircle, AlertTriangle, RotateCcw, CalendarClock } from 'lucide-react';
import { SERVICIOS, PROFESIONALES } from '../data/mockData';

export default function AgendaView({ citas, onCambiarEstado, onReprogramarRapido }) {
  const [busqueda, setBusqueda] = useState('');
  const [filtroServicio, setFiltroServicio] = useState('TODOS');
  const [filtroEstado, setFiltroEstado] = useState('TODOS');

  const getNombreServicio = (id) => SERVICIOS.find((s) => s.id === id)?.nombre || id;
  const getNombreProf = (id) => PROFESIONALES.find((p) => p.id === id)?.nombre || id;

  const citasFiltradas = citas.filter((c) => {
    const matchTexto =
      c.paciente.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.folio.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.matricula.toLowerCase().includes(busqueda.toLowerCase());
    const matchServicio = filtroServicio === 'TODOS' || c.servicioId === filtroServicio;
    const matchEstado = filtroEstado === 'TODOS' || c.estado === filtroEstado;
    return matchTexto && matchServicio && matchEstado;
  });

  // Mejora HU-05: Limpieza rápida de filtros cuando no hay coincidencias
  const limpiarFiltros = () => {
    setBusqueda('');
    setFiltroServicio('TODOS');
    setFiltroEstado('TODOS');
  };

  const badgeEstado = (estado) => {
    const estilos = {
      Confirmada: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      Programada: 'bg-sky-100 text-sky-800 border-sky-200',
      Atendida: 'bg-slate-200 text-slate-700 border-slate-300',
      Cancelada: 'bg-rose-100 text-rose-800 border-rose-200',
      'Requiere Reprogramación': 'bg-amber-100 text-amber-800 border-amber-300',
    };
    return estilos[estado] || 'bg-slate-100 text-slate-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Agenda Operativa de Citas</h2>
          <p className="text-sm text-slate-500">Consulta, filtrado, reprogramación ágil y actualización administrativa</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 block">Total Citas</span>
            <span className="text-lg font-bold text-slate-900">{citas.length}</span>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 block">Por Reprogramar</span>
            <span className="text-lg font-bold text-amber-600">
              {citas.filter((c) => c.estado === 'Requiere Reprogramación').length}
            </span>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Buscar por folio, matrícula o nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <select
          value={filtroServicio}
          onChange={(e) => setFiltroServicio(e.target.value)}
          className="text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          <option value="TODOS">Todos los servicios</option>
          {SERVICIOS.map((s) => (
            <option key={s.id} value={s.id}>{s.nombre}</option>
          ))}
        </select>

        <select
          value={filtroEstado}
          onChange={(e) => setFiltroEstado(e.target.value)}
          className="text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          <option value="TODOS">Todos los estados</option>
          <option value="Programada">Programada</option>
          <option value="Confirmada">Confirmada</option>
          <option value="Atendida">Atendida</option>
          <option value="Cancelada">Cancelada</option>
          <option value="Requiere Reprogramación">Requiere Reprogramación</option>
        </select>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-xs uppercase text-slate-600">
              <th className="py-3 px-4">Folio</th>
              <th className="py-3 px-4">Paciente / ID</th>
              <th className="py-3 px-4">Servicio y Profesional</th>
              <th className="py-3 px-4">Fecha / Hora</th>
              <th className="py-3 px-4">Consultorio</th>
              <th className="py-3 px-4">Estado</th>
              <th className="py-3 px-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {citasFiltradas.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-10 text-center space-y-3">
                  <p className="text-slate-600 font-medium">
                    No se encontraron citas que coincidan con los criterios aplicados.
                  </p>
                  <button
                    onClick={limpiarFiltros}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold bg-sky-600 text-white hover:bg-sky-700 px-3.5 py-2 rounded-lg shadow-sm transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Limpiar filtros y mostrar todo
                  </button>
                </td>
              </tr>
            ) : (
              citasFiltradas.map((cita) => (
                <tr key={cita.folio} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-semibold text-sky-700">{cita.folio}</td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-900">{cita.paciente}</div>
                    <div className="text-xs text-slate-500">{cita.matricula} · {cita.canal}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-800">{getNombreServicio(cita.servicioId)}</div>
                    <div className="text-xs text-slate-500">{getNombreProf(cita.profesionalId)}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div>{cita.fecha}</div>
                    <div className="text-xs font-semibold text-slate-600">{cita.hora} hrs</div>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{cita.consultorio}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeEstado(cita.estado)}`}>
                      {cita.estado === 'Requiere Reprogramación' && <AlertTriangle className="w-3 h-3" />}
                      {cita.estado}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    {cita.estado === 'Requiere Reprogramación' && onReprogramarRapido && (
                      <button
                        onClick={() => onReprogramarRapido(cita.folio)}
                        title="Reasignar al siguiente bloque libre (13:00 hrs)"
                        className="inline-flex items-center gap-1 text-xs bg-amber-50 text-amber-800 hover:bg-amber-100 px-2.5 py-1 rounded border border-amber-300 font-medium"
                      >
                        <CalendarClock className="w-3.5 h-3.5" /> Reasignar 13:00
                      </button>
                    )}
                    {cita.estado !== 'Confirmada' && cita.estado !== 'Cancelada' && (
                      <button
                        onClick={() => onCambiarEstado(cita.folio, 'Confirmada')}
                        title="Confirmar cita"
                        className="inline-flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-2.5 py-1 rounded border border-emerald-200"
                      >
                        <CheckCircle className="w-3.5 h-3.5" /> Confirmar
                      </button>
                    )}
                    {cita.estado !== 'Cancelada' && (
                      <button
                        onClick={() => onCambiarEstado(cita.folio, 'Cancelada')}
                        title="Cancelar cita"
                        className="inline-flex items-center gap-1 text-xs bg-rose-50 text-rose-700 hover:bg-rose-100 px-2.5 py-1 rounded border border-rose-200"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Cancelar
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
