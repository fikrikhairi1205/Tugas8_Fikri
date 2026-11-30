import { fetchDetailFilm } from '../services/filmService';
import type { FilmDetail } from '../types';
import { useFetch } from './useFetch';

export function useFilmDetail(id: number | null) {
  return useFetch<FilmDetail>(id === null ? null : `film:${id}`, (signal) => fetchDetailFilm(id as number, signal));
}
