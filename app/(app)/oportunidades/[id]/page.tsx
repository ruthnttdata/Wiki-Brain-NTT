import { EntityDetailScreen } from '@/components/entity-screens';

export default function OportunidadDetailPage({ params }: { params: { id: string } }) {
  return <EntityDetailScreen entity="oportunidades" id={params.id} />;
}
