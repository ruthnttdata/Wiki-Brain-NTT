import { EntityEditScreen } from '@/components/entity-screens';

export default function EditarProyectoPage({ params }: { params: { id: string } }) {
  return <EntityEditScreen entity="proyectos" id={params.id} />;
}
