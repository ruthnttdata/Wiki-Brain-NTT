import { EntityEditScreen } from '@/components/entity-screens';

export default function EditarOportunidadPage({ params }: { params: { id: string } }) {
  return <EntityEditScreen entity="oportunidades" id={params.id} />;
}
