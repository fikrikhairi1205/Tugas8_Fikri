import { createContext, useCallback, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Film } from '../types';

// Global state (Context API): "Daftar Saya" bisa dipakai di navbar, kartu, beranda, dan halaman detail
// tanpa mengirim props lewat banyak lapisan komponen.
interface NilaiDaftarSaya {
  daftar: Film[];
  jumlah: number;
  ada: (id: number) => boolean;
  toggle: (film: Film) => void;
  kosongkan: () => void;
}

const MyListContext = createContext<NilaiDaftarSaya | null>(null);

export function MyListProvider({ children }: { children: ReactNode }) {
  const [daftar, setDaftar] = useLocalStorage<Film[]>('filmku:daftar-saya:v1', []);

  const ada = useCallback((id: number) => daftar.some((f) => f.id === id), [daftar]);

  const toggle = useCallback(
    (film: Film) => {
      setDaftar((lama) =>
        lama.some((f) => f.id === film.id) ? lama.filter((f) => f.id !== film.id) : [film, ...lama],
      );
    },
    [setDaftar],
  );

  const kosongkan = useCallback(() => setDaftar([]), [setDaftar]);

  const nilai = useMemo(
    () => ({ daftar, jumlah: daftar.length, ada, toggle, kosongkan }),
    [daftar, ada, toggle, kosongkan],
  );

  return <MyListContext.Provider value={nilai}>{children}</MyListContext.Provider>;
}

export function useMyList(): NilaiDaftarSaya {
  const ctx = useContext(MyListContext);
  if (!ctx) throw new Error('useMyList harus dipakai di dalam <MyListProvider>');
  return ctx;
}
