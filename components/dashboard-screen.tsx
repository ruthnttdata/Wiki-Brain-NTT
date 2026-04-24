'use client';

import { PageHeader } from '@/components/page-header';
import { useAppStore } from '@/context/app-store';

export function DashboardScreen() {
  const { data } = useAppStore();
  const today = new Date().toISOString().slice(0, 10);

  const reunionesHoy = data.reuniones.filter((r) => r.fechaReunion === today);
  const oportunidadesActivas = data.oportunidades.filter((o) => ['Activa', 'En análisis'].includes(o.estado));
  const proyectosRiesgo = data.proyectos.filter((p) => p.estado.toLowerCase().includes('riesgo'));
  const tareasPendientes = data.tareas.filter((t) => t.estado !== 'Completada');

  const cards = [
    { title: 'Reuniones de hoy', count: reunionesHoy.length, items: reunionesHoy.map((i) => `${i.cliente} · ${i.tipoReunion}`) },
    {
      title: 'Oportunidades activas',
      count: oportunidadesActivas.length,
      items: oportunidadesActivas.map((i) => `${i.nombreOportunidad} · ${i.cliente}`)
    },
    { title: 'Proyectos en riesgo', count: proyectosRiesgo.length, items: proyectosRiesgo.map((i) => `${i.nombreProyecto} · ${i.estado}`) },
    { title: 'Tareas pendientes', count: tareasPendientes.length, items: tareasPendientes.map((i) => `${i.descripcion} · ${i.responsable}`) }
  ];

  return (
    <>
      <PageHeader title="Dashboard ejecutivo" />
      <section className="dashboardGrid">
        {cards.map((card) => (
          <article key={card.title} className="card">
            <h2>{card.title}</h2>
            <p className="metric">{card.count}</p>
            <ul>
              {card.items.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </>
  );
}
