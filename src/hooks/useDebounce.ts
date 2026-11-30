import { useEffect, useState } from 'react';

// Menunda perubahan nilai, supaya pencarian tidak dikirim di setiap ketikan.
export function useDebounce<T>(nilai: T, jeda = 400): T {
  const [nilaiTunda, setNilaiTunda] = useState(nilai);

  useEffect(() => {
    const timer = setTimeout(() => setNilaiTunda(nilai), jeda);
    return () => clearTimeout(timer);
  }, [nilai, jeda]);

  return nilaiTunda;
}
