'use client';

import { useMemo, useState } from 'react';
import { EntityConfig } from '@/types/entities';

export function EntityForm({
  config,
  initialValues,
  onSubmit,
  submitLabel
}: {
  config: EntityConfig;
  initialValues: Record<string, unknown>;
  onSubmit: (values: Record<string, unknown>) => void;
  submitLabel: string;
}) {
  const [values, setValues] = useState<Record<string, unknown>>(initialValues);

  const normalizedFields = useMemo(
    () => config.fields.map((field) => ({ ...field, value: values[field.key] ?? '' })),
    [config.fields, values]
  );

  return (
    <form
      className="card formGrid"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(values);
      }}
    >
      {normalizedFields.map((field) => (
        <label key={field.key} className={field.type === 'textarea' ? 'span2' : ''}>
          <span>{field.label}</span>
          {field.type === 'textarea' ? (
            <textarea value={String(field.value)} onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))} />
          ) : field.type === 'select' ? (
            <select value={String(field.value)} onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}>
              <option value="">Selecciona...</option>
              {field.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={field.type}
              required={field.required}
              value={String(field.value)}
              onChange={(e) => {
                const nextValue = field.type === 'number' ? Number(e.target.value) : e.target.value;
                setValues((prev) => ({ ...prev, [field.key]: nextValue }));
              }}
            />
          )}
        </label>
      ))}
      <div className="span2">
        <button type="submit" className="primaryBtn">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
