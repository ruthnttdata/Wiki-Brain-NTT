import { EntityDetailScreen } from '@/components/entity-screens';

export default function ProyectoDetailPage({ params }: { params: { id: string } }) {
  return <EntityDetailScreen entity="proyectos" id={params.id} />;
}
