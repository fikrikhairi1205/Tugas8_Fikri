import { useCallback, useEffect, useRef, useState } from 'react';

// Cache sederhana di memori: data yang sudah pernah diambil tidak diunduh ulang
// saat berpindah halaman (ini bagian dari "server state").
const cache = new Map<string, unknown>();

interface Keadaan<T> {
  key: string | null;
  data?: T;
  error?: Error;
}

export interface HasilFetch<T> {
  data: T | undefined;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

// Custom hook untuk server state: loading, error, data, cache, pembatalan request, dan refetch.
// key = null berarti "jangan ambil data dulu".
export function useFetch<T>(key: string | null, fetcher: (signal: AbortSignal) => Promise<T>): HasilFetch<T> {
  const [keadaan, setKeadaan] = useState<Keadaan<T>>({ key: null });
  const [ulang, setUlang] = useState(0);
  const fetcherRef = useRef(fetcher);

  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  useEffect(() => {
    if (key === null) return;
    if (ulang === 0 && cache.has(key)) return; // sudah ada di cache

    const pembatal = new AbortController();
    setKeadaan({ key });

    fetcherRef
      .current(pembatal.signal)
      .then((data) => {
        cache.set(key, data);
        setKeadaan({ key, data });
      })
      .catch((err: unknown) => {
        if (pembatal.signal.aborted) return;
        setKeadaan({ key, error: err instanceof Error ? err : new Error(String(err)) });
      });

    return () => pembatal.abort();
  }, [key, ulang]);

  const refetch = useCallback(() => {
    if (key !== null) cache.delete(key);
    setUlang((n) => n + 1);
  }, [key]);

  const cached = key !== null ? (cache.get(key) as T | undefined) : undefined;
  const sama = keadaan.key === key;
  const data = cached ?? (sama ? keadaan.data : undefined);
  const error = sama && keadaan.error ? keadaan.error : null;
  const loading = key !== null && data === undefined && error === null;

  return { data, loading, error, refetch };
}
