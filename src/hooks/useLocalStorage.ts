import { useCallback, useEffect, useState } from 'react';

/** localStorage bilan sinxronlangan holat (state). Xatolar (to'liq xotira, maxfiy rejim) jim o'tkaziladi. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* saqlab bo'lmadi — ilova baribir ishlashda davom etadi */
    }
  }, [key, value]);

  const reset = useCallback(() => setValue(initial), [initial]);

  return [value, setValue, reset] as const;
}
