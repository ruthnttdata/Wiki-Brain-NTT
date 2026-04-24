import { EntityDetailScreen } from '@/components/entity-screens';

export default function TareaDetailPage({ params }: { params: { id: string } }) {
  return <EntityDetailScreen entity="tareas" id={params.id} />;
}
