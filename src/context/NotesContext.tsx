import { createContext, useCallback, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Catatan, CatatanInput } from '../types';

interface NilaiCatatan {
  untukFilm: (filmId: number) => Catatan[];
  tambah: (filmId: number, input: CatatanInput) => void;
  hapus: (id: string) => void;
  jumlahUntuk: (filmId: number) => number;
}

const NotesContext = createContext<NilaiCatatan | null>(null);

function buatId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `c-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function NotesProvider({ children }: { children: ReactNode }) {
  const [semua, setSemua] = useLocalStorage<Catatan[]>('filmku:catatan:v1', []);

  const untukFilm = useCallback(
    (filmId: number) => semua.filter((c) => c.filmId === filmId).sort((a, b) => b.dibuat.localeCompare(a.dibuat)),
    [semua],
  );

  const jumlahUntuk = useCallback((filmId: number) => semua.filter((c) => c.filmId === filmId).length, [semua]);

  const tambah = useCallback(
    (filmId: number, input: CatatanInput) => {
      setSemua((lama) => [...lama, { id: buatId(), filmId, dibuat: new Date().toISOString(), ...input }]);
    },
    [setSemua],
  );

  const hapus = useCallback((id: string) => setSemua((lama) => lama.filter((c) => c.id !== id)), [setSemua]);

  const nilai = useMemo(() => ({ untukFilm, tambah, hapus, jumlahUntuk }), [untukFilm, tambah, hapus, jumlahUntuk]);

  return <NotesContext.Provider value={nilai}>{children}</NotesContext.Provider>;
}

export function useNotes(): NilaiCatatan {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotes harus dipakai di dalam <NotesProvider>');
  return ctx;
}
