/**
 * ========================================
 * DATOS DE EJEMPLO PARA TABLA ADAPTATIVA
 * ========================================
 * 
 * DECISIÓN DE DISEÑO: 6 elementos de muestra
 * 
 * ¿POR QUÉ 6?
 * - En móvil (1 columna): 6 cards apiladas se ven bien sin saturar
 * - En tablet (2 columnas): 6/2 = 3 filas completas (simétrico)
 * - Demuestra el patrón zebra striping en tabla
 * - Incluye variedad de datos (nombres, roles, estados, actividad)
 * 
 * COLUMNAS ELEGIDAS:
 * - Nombre: Identificador principal
 * - Rol: Categorización profesional
 * - Proyectos: Dato numérico para demostrar formato centrado
 * - Estado: Badge visual con colores (verde/gris)
 * - Última actividad: Dato temporal variable
 * 
 * VARIEDAD DE DATOS:
 * - 1 usuario "Inactivo" para mostrar badge gris
 * - Diferentes tiempos de actividad (Hoy, Ayer, X días)
 * - Diferentes cantidades de proyectos (4-12)
 * ========================================
 */
export const tableData = [
    {
        id: 1,
        nombre: "Ana García",
        rol: "Desarrolladora",
        proyectos: 8,
        estado: "Activo",
        ultimaActividad: "Hoy"
    },
    {
        id: 2,
        nombre: "Carlos Ruiz",
        rol: "Diseñador UX",
        proyectos: 5,
        estado: "Activo",
        ultimaActividad: "Ayer"
    },
    {
        id: 3,
        nombre: "María López",
        rol: "Product Manager",
        proyectos: 12,
        estado: "Activo",
        ultimaActividad: "Hoy"
    },
    {
        id: 4,
        nombre: "Juan Pérez",
        rol: "Backend Dev",
        proyectos: 6,
        estado: "Inactivo",
        ultimaActividad: "Hace 3 días"
    },
    {
        id: 5,
        nombre: "Laura Martínez",
        rol: "QA Tester",
        proyectos: 9,
        estado: "Activo",
        ultimaActividad: "Hoy"
    },
    {
        id: 6,
        nombre: "Pedro Sánchez",
        rol: "DevOps",
        proyectos: 4,
        estado: "Activo",
        ultimaActividad: "Hace 2 horas"
    }
];

// Configuración de columnas para la tabla
export const tableColumns = [
    { key: "nombre", label: "Nombre", width: "30%" },
    { key: "rol", label: "Rol", width: "25%" },
    { key: "proyectos", label: "Proyectos", width: "15%" },
    { key: "estado", label: "Estado", width: "15%" },
    { key: "ultimaActividad", label: "Última actividad", width: "15%" }
];
