import { EntityEditScreen } from '@/components/entity-screens';

export default function EditarReunionPage({ params }: { params: { id: string } }) {
  return <EntityEditScreen entity="reuniones" id={params.id} />;
}
