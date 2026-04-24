'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_DATA } from '@/lib/mock-data';
import { EntityDataMap, EntityType } from '@/types/entities';

type StoreData = { [K in EntityType]: EntityDataMap[K][] };

interface AppStoreContextValue {
  data: StoreData;
  createItem: <K extends EntityType>(entity: K, item: Omit<EntityDataMap[K], 'id'>) => string;
  updateItem: <K extends EntityType>(entity: K, id: string, item: Partial<EntityDataMap[K]>) => void;
  getItem: <K extends EntityType>(entity: K, id: string) => EntityDataMap[K] | undefined;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

const STORAGE_KEY = 'wiki-brain-store-v1';

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<StoreData>(INITIAL_DATA);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      setData(JSON.parse(raw));
    } catch {
      setData(INITIAL_DATA);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const api = useMemo<AppStoreContextValue>(
    () => ({
      data,
      createItem: (entity, item) => {
        const id = `${entity.slice(0, 3)}-${Date.now()}`;
        setData((prev) => ({ ...prev, [entity]: [{ id, ...(item as object) }, ...prev[entity]] }));
        return id;
      },
      updateItem: (entity, id, item) => {
        setData((prev) => ({
          ...prev,
          [entity]: prev[entity].map((entry) => (entry.id === id ? { ...entry, ...item } : entry))
        }));
      },
      getItem: (entity, id) => data[entity].find((entry) => entry.id === id)
    }),
    [data]
  );

  return <AppStoreContext.Provider value={api}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppStoreContext);
  if (!context) {
    throw new Error('useAppStore debe usarse dentro de AppStoreProvider');
  }
  return context;
}
