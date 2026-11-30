import type { BrowseParams, Film, SortKey } from '../types';

export const UKURAN_HALAMAN = 24;

export const GENRE_PILIHAN = [
  'Drama', 'Comedy', 'Action', 'Science-Fiction', 'Crime', 'Thriller', 'Horror',
  'Romance', 'Fantasy', 'Adventure', 'Mystery', 'Family', 'Anime', 'Medical',
];

// ---- Filter ----
export function filterFilm(films: Film[], { genre, status }: Pick<BrowseParams, 'genre' | 'status'>): Film[] {
  return films.filter((f) => {
    const cocokGenre = !genre || f.genre.includes(genre);
    const cocokStatus =
      status === 'semua' || (status === 'tayang' ? f.status === 'Running' : f.status === 'Ended');
    return cocokGenre && cocokStatus;
  });
}

// ---- Sorting ----
export function urutkanFilm(films: Film[], sort: SortKey): Film[] {
  const salinan = [...films];
  switch (sort) {
    case 'rating':
      return salinan.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
    case 'terbaru':
      return salinan.sort((a, b) => (b.tahun ?? 0) - (a.tahun ?? 0));
    case 'judul':
      return salinan.sort((a, b) => a.judul.localeCompare(b.judul, 'id'));
    default:
      return salinan.sort((a, b) => b.popularitas - a.popularitas);
  }
}

// ---- Pagination ----
export interface HasilHalaman<T> {
  items: T[];
  page: number;
  totalHalaman: number;
  total: number;
}

export function bagiHalaman<T>(items: T[], page: number, ukuran = UKURAN_HALAMAN): HasilHalaman<T> {
  const totalHalaman = Math.max(1, Math.ceil(items.length / ukuran));
  const aman = Math.min(Math.max(1, page), totalHalaman);
  const mulai = (aman - 1) * ukuran;
  return { items: items.slice(mulai, mulai + ukuran), page: aman, totalHalaman, total: items.length };
}

// ---- Baris-baris di halaman beranda ----
export interface BarisFilm {
  id: string;
  judul: string;
  films: Film[];
  lihatSemua: string;
}

// Pilihan film unggulan: berganti tiap hari, diambil dari yang populer.
export function pilihUnggulan(films: Film[], hari = new Date()): Film | null {
  const kandidat = urutkanFilm(films, 'populer')
    .filter((f) => f.posterBesar && f.sinopsis.length > 60)
    .slice(0, 12);
  if (kandidat.length === 0) return null;
  const nomorHari = Math.floor(hari.getTime() / 86_400_000);
  return kandidat[nomorHari % kandidat.length];
}

export function susunBaris(films: Film[]): BarisFilm[] {
  const baris: BarisFilm[] = [
    {
      id: 'populer',
      judul: 'Terpopuler saat ini',
      films: urutkanFilm(films, 'populer').slice(0, 20),
      lihatSemua: '/jelajah?sort=populer',
    },
    {
      id: 'rating',
      judul: 'Rating tertinggi',
      films: urutkanFilm(films, 'rating').slice(0, 20),
      lihatSemua: '/jelajah?sort=rating',
    },
  ];

  for (const genre of ['Drama', 'Comedy', 'Science-Fiction', 'Crime', 'Action']) {
    const daftar = urutkanFilm(filterFilm(films, { genre, status: 'semua' }), 'populer').slice(0, 20);
    if (daftar.length >= 4) {
      baris.push({
        id: `genre-${genre}`,
        judul: genre === 'Science-Fiction' ? 'Sci-Fi' : genre,
        films: daftar,
        lihatSemua: `/jelajah?genre=${encodeURIComponent(genre)}`,
      });
    }
  }
  return baris;
}
