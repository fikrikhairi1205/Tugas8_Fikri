import { useEffect, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

// State yang otomatis tersimpan di localStorage (generic <T>).
export function useLocalStorage<T>(key: string, awal: T): [T, Dispatch<SetStateAction<T>>] {
  const [nilai, setNilai] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : awal;
    } catch {
      return awal;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(nilai));
    } catch {
      // penyimpanan penuh atau diblokir: abaikan
    }
  }, [key, nilai]);

  return [nilai, setNilai];
}
