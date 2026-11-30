import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SERVICIOS, PROFESIONALES } from '../data/mockData';

export default function NuevaCitaView({ citasExistentes, onRegistrarCita }) {
  const [matricula, setMatricula] = useState('');
  const [paciente, setPaciente] = useState('');
  const [contacto, setContacto] = useState('');
  const [servicioId, setServicioId] = useState('SRV-01');
  const [profesionalId, setProfesionalId] = useState('PROF-01');
  const [fecha, setFecha] = useState('2026-11-30');
  const [hora, setHora] = useState('12:00');
  const [canal, setCanal] = useState('Ventanilla');

  const [error, setError] = useState('');
  const [exito, setExito] = useState('');

  const profesionalesFiltrados = PROFESIONALES.filter((p) => p.servicioId === servicioId);

  const handleServicioChange = (nuevoSrv) => {
    setServicioId(nuevoSrv);
    const primerProf = PROFESIONALES.find((p) => p.servicioId === nuevoSrv);
    if (primerProf) setProfesionalId(primerProf.id);
  };

  // Funcionalidad 2: Validación de formulario y prevención de traslape de horario/consultorio (RF-01 / AC-01)
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setExito('');

    if (!matricula.trim() || !paciente.trim() || !contacto.trim()) {
      setError('Todos los datos administrativos de identificación y contacto son obligatorios.');
      return;
    }

    const profSeleccionado = PROFESIONALES.find((p) => p.id === profesionalId);

    // Validar choque de profesional o consultorio en misma fecha y hora
    const choque = citasExistentes.find(
      (c) =>
        c.estado !== 'Cancelada' &&
        c.fecha === fecha &&
        c.hora === hora &&
        (c.profesionalId === profesionalId || c.consultorio === profSeleccionado?.consultorio)
    );

    if (choque) {
      setError(
        `Conflicto de disponibilidad (AC-01): Ya existe la cita ${choque.folio} a las ${hora} hrs con ${profSeleccionado?.nombre} en ${profSeleccionado?.consultorio}.`
      );
      return;
    }

    // Validar cita superpuesta del mismo paciente
    const doblePaciente = citasExistentes.find(
      (c) =>
        c.estado !== 'Cancelada' &&
        c.matricula.toLowerCase() === matricula.trim().toLowerCase() &&
        c.fecha === fecha &&
        c.hora === hora
    );

    if (doblePaciente) {
      setError(`El usuario con matrícula ${matricula} ya cuenta con una cita activa a las ${hora} hrs.`);
      return;
    }

    const nuevoFolio = `MED-2026-00${citasExistentes.length + 1}`;
    const nuevaCita = {
      folio: nuevoFolio,
      matricula: matricula.trim(),
      paciente: paciente.trim(),
      contacto: contacto.trim(),
      servicioId,
      profesionalId,
      fecha,
      hora,
      consultorio: profSeleccionado?.consultorio || 'Consultorio 1',
      estado: 'Programada',
      canal,
    };

    onRegistrarCita(nuevaCita);
    setExito(`Cita registrada correctamente con folio ${nuevoFolio}. Notificación simulada enviada a ${contacto}.`);
    setMatricula('');
    setPaciente('');
    setContacto('');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Registrar Nueva Cita Administrativa</h2>
        <p className="text-sm text-slate-500">
          Validación en tiempo real de disponibilidad de profesional y consultorio compartido (RF-01)
        </p>
      </div>

      <div className="bg-sky-50 border border-sky-200 rounded-lg p-3 flex items-start gap-2.5 text-xs text-sky-900">
        <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
        <span>
          <strong>Política de minimización de datos (SRS):</strong> No capture síntomas, diagnósticos ni motivos clínicos. Solo datos administrativos de contacto y agenda.
        </span>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-300 text-rose-800 px-4 py-3 rounded-lg flex items-start gap-2.5 text-sm">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {exito && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-lg flex items-start gap-2.5 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <span>{exito}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Matrícula / ID Institucional *</label>
            <input
              type="text"
              placeholder="Ej. 202245891"
              value={matricula}
              onChange={(e) => setMatricula(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nombre Completo *</label>
            <input
              type="text"
              placeholder="Nombre y apellidos"
              value={paciente}
              onChange={(e) => setPaciente(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Correo Institucional o Teléfono *</label>
            <input
              type="text"
              placeholder="usuario@alumno.umc.edu.mx"
              value={contacto}
              onChange={(e) => setContacto(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Canal de Solicitud</label>
            <select
              value={canal}
              onChange={(e) => setCanal(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            >
              <option value="Ventanilla">Ventanilla</option>
              <option value="Portal Web">Portal Web</option>
              <option value="Teléfono">Teléfono</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Servicio de Atención</label>
            <select
              value={servicioId}
              onChange={(e) => handleServicioChange(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            >
              {SERVICIOS.map((s) => (
                <option key={s.id} value={s.id}>{s.nombre}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Profesional y Consultorio</label>
            <select
              value={profesionalId}
              onChange={(e) => setProfesionalId(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            >
              {profesionalesFiltrados.map((p) => (
                <option key={p.id} value={p.id}>{p.nombre} ({p.consultorio})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Fecha de Cita</label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Horario Disponible</label>
            <select
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            >
              <option value="09:00">09:00 hrs</option>
              <option value="10:00">10:00 hrs</option>
              <option value="11:00">11:00 hrs</option>
              <option value="12:00">12:00 hrs</option>
              <option value="13:00">13:00 hrs</option>
            </select>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="bg-sky-600 hover:bg-sky-700 text-white font-medium text-sm px-5 py-2.5 rounded-lg shadow transition"
          >
            Validar y Guardar Cita
          </button>
        </div>
      </form>
    </div>
  );
}
