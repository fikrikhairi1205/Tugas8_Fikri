import { cariFilm } from '../services/filmService';
import type { Film } from '../types';
import { useFetch } from './useFetch';

// Kata kunci kosong = tidak mencari (key null).
export function useFilmSearch(kata: string) {
  const bersih = kata.trim();
  return useFetch<Film[]>(bersih ? `cari:${bersih.toLowerCase()}` : null, (signal) => cariFilm(bersih, signal));
}
