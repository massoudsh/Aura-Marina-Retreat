'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { SAVED_EVENT, SAVED_STORAGE_KEY } from '@/src/lib/catalog';

function readSaved(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(SAVED_STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function writeSaved(ids: string[]) {
  try {
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Private mode or full storage: keep the in-memory state working.
  }
  window.dispatchEvent(new Event(SAVED_EVENT));
}

/**
 * Wishlist state persisted in localStorage. `ready` is false until the first
 * client read so components can avoid rendering a misleading zero count.
 */
export function useSaved() {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const idsRef = useRef<string[]>([]);

  useEffect(() => {
    const stored = readSaved();
    idsRef.current = stored;
    setIds(stored);
    setReady(true);

    const sync = () => {
      const next = readSaved();
      idsRef.current = next;
      setIds(next);
    };

    window.addEventListener(SAVED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(SAVED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggle = useCallback((id: string) => {
    const current = idsRef.current;
    const next = current.includes(id) ? current.filter((value) => value !== id) : [...current, id];
    idsRef.current = next;
    writeSaved(next);
    setIds(next);
  }, []);

  const remove = useCallback((id: string) => {
    const next = idsRef.current.filter((value) => value !== id);
    idsRef.current = next;
    writeSaved(next);
    setIds(next);
  }, []);

  return { ids, ready, toggle, remove, isSaved: (id: string) => ids.includes(id) };
}
