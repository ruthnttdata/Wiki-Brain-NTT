import { EntityConfig, EntityType } from '@/types/entities';

export const ENTITY_CONFIGS: Record<EntityType, EntityConfig> = {
  oportunidades: {
    key: 'oportunidades',
    title: 'Oportunidades',
    singular: 'oportunidad',
    listColumns: ['nombreOportunidad', 'cliente', 'estado', 'responsable', 'fechaEstimadaCierre'],
    fields: [
      { key: 'fechaCreacion', label: 'Fecha de creación', type: 'date', required: true },
      { key: 'cliente', label: 'Cliente', type: 'text', required: true },
      { key: 'nombreOportunidad', label: 'Nombre de oportunidad', type: 'text', required: true },
      { key: 'tipoProyecto', label: 'Tipo de proyecto', type: 'text' },
      { key: 'equipoPrevisto', label: 'Equipo previsto', type: 'textarea' },
      { key: 'revenue', label: 'Revenue (€)', type: 'number' },
      { key: 'coste', label: 'Coste (€)', type: 'number' },
      { key: 'cmPercent', label: 'CM %', type: 'number' },
      { key: 'planificacion', label: 'Planificación', type: 'textarea' },
      { key: 'propuestaPdfUrl', label: 'URL propuesta PDF', type: 'text' },
      { key: 'estado', label: 'Estado', type: 'select', options: ['Activa', 'En análisis', 'Ganada', 'Perdida'] },
      { key: 'descripcion', label: 'Descripción', type: 'textarea' },
      { key: 'responsable', label: 'Responsable', type: 'text' },
      { key: 'probabilidad', label: 'Probabilidad %', type: 'number' },
      { key: 'siguienteHito', label: 'Siguiente hito', type: 'text' },
      { key: 'fechaEstimadaCierre', label: 'Fecha estimada de cierre', type: 'date' },
      { key: 'riesgosComerciales', label: 'Riesgos comerciales', type: 'textarea' }
    ]
  },
  proyectos: {
    key: 'proyectos',
    title: 'Proyectos',
    singular: 'proyecto',
    listColumns: ['nombreProyecto', 'cliente', 'estado', 'responsable', 'estadoOperativo'],
    fields: [
      { key: 'cliente', label: 'Cliente', type: 'text', required: true },
      { key: 'nombreProyecto', label: 'Nombre del proyecto', type: 'text', required: true },
      { key: 'descripcion', label: 'Descripción', type: 'textarea' },
      { key: 'tipologiaProyecto', label: 'Tipología de proyecto', type: 'text' },
      { key: 'prisma', label: 'Prisma', type: 'text' },
      { key: 'responsable', label: 'Responsable', type: 'text' },
      { key: 'interlocutores', label: 'Interlocutores', type: 'textarea' },
      { key: 'equipo', label: 'Equipo', type: 'textarea' },
      { key: 'estado', label: 'Estado', type: 'select', options: ['On track', 'En riesgo', 'Bloqueado', 'Cerrado'] },
      { key: 'margen', label: 'Margen %', type: 'number' },
      { key: 'revenue', label: 'Revenue (€)', type: 'number' },
      { key: 'coste', label: 'Coste (€)', type: 'number' },
      { key: 'riesgos', label: 'Riesgos', type: 'textarea' },
      { key: 'proximosPasos', label: 'Próximos pasos', type: 'textarea' },
      { key: 'stackTecnologico', label: 'Stack tecnológico', type: 'text' },
      { key: 'fechaInicio', label: 'Fecha de inicio', type: 'date' },
      { key: 'fechaFin', label: 'Fecha fin', type: 'date' },
      { key: 'oportunidadAsociada', label: 'Oportunidad asociada', type: 'text' },
      { key: 'estadoFinanciero', label: 'Estado financiero', type: 'text' },
      { key: 'estadoOperativo', label: 'Estado operativo', type: 'text' },
      { key: 'ultimaActualizacion', label: 'Última actualización', type: 'date' }
    ]
  },
  reuniones: {
    key: 'reuniones',
    title: 'Reuniones',
    singular: 'reunión',
    listColumns: ['fechaReunion', 'cliente', 'tipoReunion', 'proyectoAsociado'],
    fields: [
      { key: 'fechaReunion', label: 'Fecha de reunión', type: 'date', required: true },
      { key: 'cliente', label: 'Cliente', type: 'text', required: true },
      { key: 'proyectoAsociado', label: 'Proyecto asociado', type: 'text' },
      { key: 'oportunidadAsociada', label: 'Oportunidad asociada', type: 'text' },
      { key: 'tipoReunion', label: 'Tipo de reunión', type: 'text' },
      { key: 'interlocutoresCliente', label: 'Interlocutores cliente', type: 'textarea' },
      { key: 'interlocutoresNTT', label: 'Interlocutores NTT', type: 'textarea' },
      { key: 'contexto', label: 'Contexto', type: 'textarea' },
      { key: 'puntosTratados', label: 'Puntos tratados', type: 'textarea' },
      { key: 'tareasResponsables', label: 'Tareas y responsables', type: 'textarea' },
      { key: 'acuerdos', label: 'Acuerdos', type: 'textarea' },
      { key: 'nextSteps', label: 'Next steps', type: 'textarea' },
      { key: 'resumenEjecutivo', label: 'Resumen ejecutivo', type: 'textarea' }
    ]
  },
  tareas: {
    key: 'tareas',
    title: 'Tareas',
    singular: 'tarea',
    listColumns: ['descripcion', 'cliente', 'responsable', 'fechaObjetivo', 'estado'],
    fields: [
      { key: 'cliente', label: 'Cliente', type: 'text' },
      { key: 'proyectoAsociado', label: 'Proyecto asociado', type: 'text' },
      { key: 'oportunidadAsociada', label: 'Oportunidad asociada', type: 'text' },
      { key: 'reunionAsociada', label: 'Reunión asociada', type: 'text' },
      { key: 'tipoTarea', label: 'Tipo de tarea', type: 'text' },
      { key: 'descripcion', label: 'Descripción', type: 'textarea', required: true },
      { key: 'responsable', label: 'Responsable', type: 'text' },
      { key: 'fechaObjetivo', label: 'Fecha objetivo', type: 'date' },
      { key: 'prioridad', label: 'Prioridad', type: 'select', options: ['Alta', 'Media', 'Baja'] },
      { key: 'estado', label: 'Estado', type: 'select', options: ['Pendiente', 'En curso', 'Completada'] },
      { key: 'notas', label: 'Notas', type: 'textarea' }
    ]
  }
};
