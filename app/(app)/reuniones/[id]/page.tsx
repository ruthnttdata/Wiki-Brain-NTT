import { EntityDetailScreen } from '@/components/entity-screens';

export default function ReunionDetailPage({ params }: { params: { id: string } }) {
  return <EntityDetailScreen entity="reuniones" id={params.id} />;
}
