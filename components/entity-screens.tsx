'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { EntityDetail } from '@/components/entity-detail';
import { EntityForm } from '@/components/entity-form';
import { EntityTable } from '@/components/entity-table';
import { PageHeader } from '@/components/page-header';
import { useAppStore } from '@/context/app-store';
import { ENTITY_CONFIGS } from '@/lib/entity-config';
import { EntityType } from '@/types/entities';

export function EntityListScreen({ entity }: { entity: EntityType }) {
  const { data } = useAppStore();
  const config = ENTITY_CONFIGS[entity];

  return (
    <>
      <PageHeader title={config.title} actionLabel={`Nueva ${config.singular}`} actionHref={`/${entity}/${entity === 'proyectos' ? 'nuevo' : 'nueva'}`} />
      <EntityTable entity={entity} config={config} rows={data[entity] as unknown as Record<string, unknown>[]} />
    </>
  );
}

export function EntityCreateScreen({ entity }: { entity: EntityType }) {
  const router = useRouter();
  const { createItem } = useAppStore();
  const config = ENTITY_CONFIGS[entity];

  const defaults = Object.fromEntries(config.fields.map((f) => [f.key, f.type === 'number' ? 0 : '']));

  return (
    <>
      <PageHeader title={`Nueva ${config.singular}`} />
      <EntityForm
        config={config}
        initialValues={defaults}
        submitLabel="Guardar"
        onSubmit={(values) => {
          const id = createItem(entity, values as never);
          router.push(`/${entity}/${id}`);
        }}
      />
    </>
  );
}

export function EntityDetailScreen({ entity, id }: { entity: EntityType; id: string }) {
  const { getItem } = useAppStore();
  const config = ENTITY_CONFIGS[entity];
  const row = getItem(entity, id) as Record<string, unknown> | undefined;

  if (!row) return <div className="card">No se encontró el registro.</div>;

  return (
    <>
      <PageHeader title={`${config.singular} · detalle`} />
      <div className="inlineActions">
        <Link href={`/${entity}/${id}/editar`} className="primaryBtn">
          Editar
        </Link>
      </div>
      <EntityDetail config={config} row={row} />
    </>
  );
}

export function EntityEditScreen({ entity, id }: { entity: EntityType; id: string }) {
  const router = useRouter();
  const { getItem, updateItem } = useAppStore();
  const config = ENTITY_CONFIGS[entity];
  const row = getItem(entity, id) as Record<string, unknown> | undefined;

  if (!row) return <div className="card">No se encontró el registro.</div>;

  return (
    <>
      <PageHeader title={`Editar ${config.singular}`} />
      <EntityForm
        config={config}
        initialValues={row}
        submitLabel="Actualizar"
        onSubmit={(values) => {
          updateItem(entity, id, values as never);
          router.push(`/${entity}/${id}`);
        }}
      />
    </>
  );
}
