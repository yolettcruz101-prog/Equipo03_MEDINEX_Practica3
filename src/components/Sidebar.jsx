import React from 'react';
import { Calendar, PlusCircle, ShieldAlert, ClipboardList, Activity } from 'lucide-react';

export default function Sidebar({ vistaActiva, setVistaActiva }) {
  const menu = [
    { id: 'agenda', label: 'Agenda y Resumen', icon: Calendar },
    { id: 'nueva', label: 'Nueva Cita (RF-01)', icon: PlusCircle },
    { id: 'bloqueos', label: 'Bloqueos Horarios (RF-02)', icon: ShieldAlert },
    { id: 'bitacora', label: 'Bitácora Auditoría (RF-04)', icon: ClipboardList },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col justify-between p-4">
      <div>
        <div className="flex items-center gap-3 px-2 py-4 border-b border-slate-700">
          <div className="bg-sky-500 p-2 rounded-lg">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-wide">MEDINEX</h1>
            <p className="text-xs text-slate-400">Clínica Universitaria UMC</p>
          </div>
        </div>

        <nav className="mt-6 space-y-1.5">
          {menu.map((item) => {
            const Icon = item.icon;
            const activo = vistaActiva === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setVistaActiva(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  activo
                    ? 'bg-sky-600 text-white shadow'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700 text-xs text-slate-300">
        <p className="font-semibold text-sky-400 mb-1">Alcance Piloto (Práctica 3)</p>
        <p>Gestión estrictamente administrativa. Sin datos ni expedientes clínicos (SRS v1.0).</p>
      </div>
    </aside>
  );
}
