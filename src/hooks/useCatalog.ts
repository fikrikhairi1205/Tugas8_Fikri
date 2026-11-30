import { fetchKatalog } from '../services/filmService';
import type { Film } from '../types';
import { useFetch } from './useFetch';

export function useCatalog() {
  return useFetch<Film[]>('katalog', fetchKatalog);
}
