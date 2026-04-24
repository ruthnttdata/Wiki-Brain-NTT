import Link from 'next/link';
import { EntityConfig, EntityType } from '@/types/entities';

export function EntityTable({ entity, config, rows }: { entity: EntityType; config: EntityConfig; rows: Record<string, unknown>[] }) {
  return (
    <div className="card overflow">
      <table className="table">
        <thead>
          <tr>
            {config.listColumns.map((column) => (
              <th key={column}>{config.fields.find((field) => field.key === column)?.label ?? column}</th>
            ))}
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={String(row.id)}>
              {config.listColumns.map((column) => (
                <td key={column}>{String(row[column] ?? '-')}</td>
              ))}
              <td>
                <Link href={`/${entity}/${row.id}`} className="textLink">
                  Ver detalle
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
