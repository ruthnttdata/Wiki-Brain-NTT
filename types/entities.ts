export type EntityType = 'oportunidades' | 'proyectos' | 'reuniones' | 'tareas';

export type FieldType = 'text' | 'number' | 'date' | 'textarea' | 'select';

export interface BaseEntity {
  id: string;
}

export interface Oportunidad extends BaseEntity {
  fechaCreacion: string;
  cliente: string;
  nombreOportunidad: string;
  tipoProyecto: string;
  equipoPrevisto: string;
  revenue: number;
  coste: number;
  cmPercent: number;
  planificacion: string;
  propuestaPdfUrl: string;
  estado: string;
  descripcion: string;
  responsable: string;
  probabilidad: number;
  siguienteHito: string;
  fechaEstimadaCierre: string;
  riesgosComerciales: string;
}

export interface Proyecto extends BaseEntity {
  cliente: string;
  nombreProyecto: string;
  descripcion: string;
  tipologiaProyecto: string;
  prisma: string;
  responsable: string;
  interlocutores: string;
  equipo: string;
  estado: string;
  margen: number;
  revenue: number;
  coste: number;
  riesgos: string;
  proximosPasos: string;
  stackTecnologico: string;
  fechaInicio: string;
  fechaFin: string;
  oportunidadAsociada: string;
  estadoFinanciero: string;
  estadoOperativo: string;
  ultimaActualizacion: string;
}

export interface Reunion extends BaseEntity {
  fechaReunion: string;
  cliente: string;
  proyectoAsociado: string;
  oportunidadAsociada: string;
  tipoReunion: string;
  interlocutoresCliente: string;
  interlocutoresNTT: string;
  contexto: string;
  puntosTratados: string;
  tareasResponsables: string;
  acuerdos: string;
  nextSteps: string;
  resumenEjecutivo: string;
}

export interface Tarea extends BaseEntity {
  cliente: string;
  proyectoAsociado: string;
  oportunidadAsociada: string;
  reunionAsociada: string;
  tipoTarea: string;
  descripcion: string;
  responsable: string;
  fechaObjetivo: string;
  prioridad: string;
  estado: string;
  notas: string;
}

export type EntityDataMap = {
  oportunidades: Oportunidad;
  proyectos: Proyecto;
  reuniones: Reunion;
  tareas: Tarea;
};

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
}

export interface EntityConfig {
  key: EntityType;
  title: string;
  singular: string;
  listColumns: string[];
  fields: FieldConfig[];
}
