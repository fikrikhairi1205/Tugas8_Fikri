// Union types
export type SortKey = 'populer' | 'rating' | 'terbaru' | 'judul';
export type StatusFilter = 'semua' | 'tayang' | 'tamat';

// Model data yang dipakai seluruh UI (sudah dirapikan dari format API).
export interface Film {
  id: number;
  judul: string;
  genre: string[];
  rating: number | null;
  tahun: number | null;
  durasi: number | null; // menit
  status: string;
  bahasa: string | null;
  jaringan: string | null;
  popularitas: number;
  poster: string | null;
  posterBesar: string | null;
  sinopsis: string;
  situs: string | null;
}

export interface Pemeran {
  id: number;
  nama: string;
  peran: string;
  foto: string | null;
}

export interface FilmDetail extends Film {
  pemeran: Pemeran[];
}

// Catatan pribadi yang ditulis lewat formulir.
export interface Catatan {
  id: string;
  filmId: number;
  nama: string;
  rating: number;
  teks: string;
  dibuat: string; // ISO date
}

export type CatatanInput = Pick<Catatan, 'nama' | 'rating' | 'teks'>;

// Parameter halaman Jelajah yang disimpan di URL.
export interface BrowseParams {
  q: string;
  genre: string;
  status: StatusFilter;
  sort: SortKey;
  page: number;
}
