import { EntityDataMap } from '@/types/entities';

export const INITIAL_DATA: { [K in keyof EntityDataMap]: EntityDataMap[K][] } = {
  oportunidades: [
    {
      id: 'opp-1',
      fechaCreacion: '2026-04-01',
      cliente: 'Banco Azul',
      nombreOportunidad: 'Plataforma de analítica comercial',
      tipoProyecto: 'Data & AI',
      equipoPrevisto: 'PO, Data Engineer, PM',
      revenue: 320000,
      coste: 210000,
      cmPercent: 34,
      planificacion: 'Kickoff en mayo, entrega en Q4',
      propuestaPdfUrl: '',
      estado: 'Activa',
      descripcion: 'Transformación comercial para red de oficinas.',
      responsable: 'Laura M.',
      probabilidad: 70,
      siguienteHito: 'Comité de inversión',
      fechaEstimadaCierre: '2026-05-15',
      riesgosComerciales: 'Competidor directo con menor precio.'
    }
  ],
  proyectos: [
    {
      id: 'proy-1',
      cliente: 'Retail Nova',
      nombreProyecto: 'Customer 360',
      descripcion: 'Integración de fuentes para visión unificada de cliente.',
      tipologiaProyecto: 'Consultoría + Implementación',
      prisma: 'Crecimiento',
      responsable: 'Carlos G.',
      interlocutores: 'CIO, Director CRM',
      equipo: 'TL, 2 FE, 2 BE, QA',
      estado: 'En riesgo',
      margen: 18,
      revenue: 450000,
      coste: 365000,
      riesgos: 'Dependencia de proveedor externo.',
      proximosPasos: 'Cerrar backlog crítico sprint 12.',
      stackTecnologico: 'Next.js, Firebase, BigQuery',
      fechaInicio: '2026-02-10',
      fechaFin: '2026-09-30',
      oportunidadAsociada: 'Plataforma CRM Omnicanal',
      estadoFinanciero: 'Ajustado',
      estadoOperativo: 'Con alertas',
      ultimaActualizacion: '2026-04-22'
    }
  ],
  reuniones: [
    {
      id: 'reu-1',
      fechaReunion: '2026-04-23',
      cliente: 'Banco Azul',
      proyectoAsociado: 'Customer Insights',
      oportunidadAsociada: 'Plataforma de analítica comercial',
      tipoReunion: 'Seguimiento semanal',
      interlocutoresCliente: 'Dir. Comercial, PMO',
      interlocutoresNTT: 'Engagement Manager, TL',
      contexto: 'Revisión de avances de Q2',
      puntosTratados: 'KPIs, riesgos, dependencias',
      tareasResponsables: 'Ana: informe; Pedro: arquitectura',
      acuerdos: 'Mantener fecha de hito intermedio',
      nextSteps: 'Enviar acta + plan de mitigación',
      resumenEjecutivo: 'Buen avance con un riesgo en integración.'
    }
  ],
  tareas: [
    {
      id: 'tar-1',
      cliente: 'Retail Nova',
      proyectoAsociado: 'Customer 360',
      oportunidadAsociada: '',
      reunionAsociada: 'reu-1',
      tipoTarea: 'Preparación de comité',
      descripcion: 'Preparar informe de estado para comité ejecutivo',
      responsable: 'Carlos G.',
      fechaObjetivo: '2026-04-25',
      prioridad: 'Alta',
      estado: 'Pendiente',
      notas: 'Incluir desviación presupuestaria.'
    }
  ]
};
