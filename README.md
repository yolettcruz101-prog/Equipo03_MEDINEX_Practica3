# Equipo03_MEDINEX_Practica3

Prototipo funcional de frontend (piloto de validación de interfaz y flujo operativo) para el **Caso Maestro MEDINEX** — Sistema de Gestión de Citas y Atención Administrativa para la Clínica de Bienestar Universitario (UMC).

**Asignatura:** Ingeniería de Software I · Facultad de Ciencias de la Computación (BUAP)  
**Docente:** Dr. Luis Yael Méndez Sánchez  
**Equipo:** Equipo 03  
**Integrante:** Yolett Yamileth Méndez Cruz  

---

## 1. Descripción y Alcance del Prototipo

Este repositorio contiene la evidencia tangible de la transición entre la fase de **Elaboración** y el inicio de **Construcción** bajo el modelo de proceso **RUP adaptado con prototipado**, continuando las líneas base **SRS v1.0** (Práctica 1) y **DAS/SDD v1.0** (Práctica 2).

> **Nota académica de alcance:** Este prototipo implementa únicamente la capa de presentación (frontend) con datos simulados en memoria. No incluye persistencia en base de datos SQL real, autenticación institucional SSO/LDAP ni envío real de correos electrónicos SMTP, componentes que corresponden a la fase completa de construcción del backend.

### Pantallas y Funcionalidades Implementadas
1. **Agenda y Resumen Operativo (`AgendaView.jsx`):** Visualización de citas administrativas, contadores de estado, búsqueda por folio/matrícula/nombre y filtrado por servicio o estado (`RF-01`).
2. **Registro de Nueva Cita (`NuevaCitaView.jsx`):** Formulario administrativo (sin campos médicos ni expedientes clínicos) con validación de campos obligatorios y prevención lógica de traslapes por profesional, consultorio compartido y paciente (`RF-01`, `AC-01`).
3. **Gestión de Bloqueos de Horario (`BloqueosView.jsx`):** Registro de suspensiones horarias y simulación automática de detección de choques, marcando citas activas como *Requiere Reprogramación* (`RF-02`).
4. **Bitácora de Auditoría (`BitacoraView.jsx`):** Registro inmutable de todos los movimientos realizados durante la sesión (`RF-04`) y simulación visual del adaptador de notificaciones (`RF-03`).

---

## 2. Tecnologías Utilizadas
- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Lucide React** (iconografía)

---

## 3. Estructura del Proyecto

```text
Equipo03_MEDINEX_Practica3/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   └── Sidebar.jsx
    ├── data/
    │   └── mockData.js
    └── pages/
        ├── AgendaView.jsx
        ├── BitacoraView.jsx
        ├── BloqueosView.jsx
        └── NuevaCitaView.jsx

## Control de Calidad y Liberación (Práctica 5)
- **Versión evaluada:** `v1.0.0-academica`
- **Correcciones verificadas:** `DEF-001` (validación preventiva de traslapes en `reprogramarCitaSegura()`) y `DEF-002` (restablecimiento rápido de filtros en agenda).
- **Suite automatizada:** `node tests/validaciones.test.mjs` (6/6 pruebas aprobadas) y flujo CI activo en GitHub Actions.
