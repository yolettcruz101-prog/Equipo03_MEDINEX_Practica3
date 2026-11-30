import React from 'react';
import { Lock, Download } from 'lucide-react';

export default function BitacoraView({ registros }) {
  // Mejora HU-06: Exportación de bitácora administrativa a CSV para control de coordinación
  const exportarCSV = () => {
    const encabezados = ['ID Evento', 'Fecha y Hora', 'Usuario Ejecutor', 'Accion', 'Detalle Operativo'];
    const filas = registros.map((r) =>
      [r.id, r.fechaHora, r.usuario, r.accion, `"${r.detalle.replace(/"/g, '""')}"`].join(',')
    );
    const contenido = [encabezados.join(','), ...filas].join('\n');
    const blob = new Blob([contenido], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'MEDINEX_Bitacora_Auditoria.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Bitácora de Auditoría Administrativa</h2>
          <p className="text-sm text-slate-500">
            Registro inmutable de creación, modificación, cancelación y bloqueos (RF-04)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={exportarCSV}
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 rounded-lg shadow-sm transition"
          >
            <Download className="w-3.5 h-3.5" /> Exportar CSV
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-slate-200 text-slate-700 px-3 py-1.5 rounded-full">
            <Lock className="w-3.5 h-3.5" /> Solo lectura
          </span>
        </div>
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
