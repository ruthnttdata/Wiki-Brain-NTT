import { EntityConfig } from '@/types/entities';

export function EntityDetail({ config, row }: { config: EntityConfig; row: Record<string, unknown> }) {
  return (
    <div className="card detailGrid">
      {config.fields.map((field) => (
        <div key={field.key}>
          <div className="detailLabel">{field.label}</div>
          <div>{String(row[field.key] ?? '-')}</div>
        </div>
      ))}
    </div>
  );
}
