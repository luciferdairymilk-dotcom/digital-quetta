import { useCallback, useState } from 'react';

function readIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function useBookmarks(storageKey: string) {
  const [savedIds, setSavedIds] = useState<string[]>(() => readIds(storageKey));

  const toggleSaved = useCallback(
    (id: string) => {
      setSavedIds((prev) => {
        const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // Ignore storage quota restrictions
        }
        return next;
      });
    },
    [storageKey],
  );

  return { savedIds, toggleSaved };
}
