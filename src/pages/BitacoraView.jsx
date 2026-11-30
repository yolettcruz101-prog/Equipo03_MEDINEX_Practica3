import React from 'react';
import { ClipboardList, Lock } from 'lucide-react';

export default function BitacoraView({ registros }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Bitácora de Auditoría Administrativa</h2>
          <p className="text-sm text-slate-500">
            Registro inmutable de creación, modificación, cancelación y bloqueos (RF-04)
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-slate-200 text-slate-700 px-3 py-1.5 rounded-full">
          <Lock className="w-3.5 h-3.5" /> Solo lectura (Inmutable)
        </span>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-xs uppercase text-slate-600">
              <th className="py-3 px-4">ID Evento</th>
              <th className="py-3 px-4">Fecha y Hora</th>
              <th className="py-3 px-4">Usuario Ejecutor</th>
              <th className="py-3 px-4">Acción</th>
              <th className="py-3 px-4">Detalle Operativo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {registros.map((reg) => (
              <tr key={reg.id} className="hover:bg-slate-50">
                <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-600">{reg.id}</td>
                <td className="py-3 px-4 text-xs text-slate-600">{reg.fechaHora}</td>
                <td className="py-3 px-4 font-medium text-slate-800">{reg.usuario}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 text-xs font-semibold rounded bg-sky-50 text-sky-800 border border-sky-200">
                    {reg.accion}
                  </span>
                </td>
                <td className="py-3 px-4 text-slate-700">{reg.detalle}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
