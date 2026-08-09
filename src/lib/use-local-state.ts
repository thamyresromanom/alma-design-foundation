import { useCallback, useEffect, useState } from "react";

/** Armazenamento local simples — pronto para migrar para backend no futuro. */
export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* silêncio */
    }
    setHydrated(true);
  }, [key]);

  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* silêncio */
      }
    },
    [key],
  );

  return { value, setValue: update, hydrated } as const;
}
