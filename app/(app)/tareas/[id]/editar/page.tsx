import { EntityEditScreen } from '@/components/entity-screens';

export default function EditarTareaPage({ params }: { params: { id: string } }) {
  return <EntityEditScreen entity="tareas" id={params.id} />;
}
