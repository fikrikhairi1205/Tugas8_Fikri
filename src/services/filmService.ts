import type { Film, FilmDetail, Pemeran } from '../types';
import { ApiError, getJson } from './api';

// ---- Bentuk data mentah dari API TVmaze (https://www.tvmaze.com/api) ----
interface RawImage {
  medium?: string;
  original?: string;
}

interface RawShow {
  id: number;
  name: string;
  genres?: string[];
  status?: string;
  runtime?: number | null;
  averageRuntime?: number | null;
  premiered?: string | null;
  language?: string | null;
  rating?: { average: number | null } | null;
  weight?: number;
  network?: { name: string } | null;
  webChannel?: { name: string } | null;
  image?: RawImage | null;
  summary?: string | null;
  officialSite?: string | null;
  _embedded?: { cast?: RawCast[] };
}

interface RawCast {
  person: { id: number; name: string; image?: RawImage | null };
  character: { name: string };
}

// Berapa halaman katalog yang diambil (tiap halaman berisi sampai 250 judul).
const HALAMAN_KATALOG = [0, 1];

// ---- Fungsi pembantu untuk merapikan data ----
function pakaiHttps(url?: string | null): string | null {
  return url ? url.replace(/^http:\/\//, 'https://') : null;
}

function bersihkanHtml(html?: string | null): string {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

export function petakanFilm(raw: RawShow): Film {
  const tahun = raw.premiered ? Number.parseInt(raw.premiered.slice(0, 4), 10) : NaN;
  return {
    id: raw.id,
    judul: raw.name,
    genre: raw.genres ?? [],
    rating: raw.rating?.average ?? null,
    tahun: Number.isNaN(tahun) ? null : tahun,
    durasi: raw.runtime ?? raw.averageRuntime ?? null,
    status: raw.status ?? 'Unknown',
    bahasa: raw.language ?? null,
    jaringan: raw.network?.name ?? raw.webChannel?.name ?? null,
    popularitas: raw.weight ?? 0,
    poster: pakaiHttps(raw.image?.medium ?? raw.image?.original),
    posterBesar: pakaiHttps(raw.image?.original ?? raw.image?.medium),
    sinopsis: bersihkanHtml(raw.summary),
    situs: raw.officialSite ?? null,
  };
}

function petakanPemeran(raw: RawCast[] | undefined): Pemeran[] {
  if (!raw) return [];
  const terlihat = new Set<string>();
  const hasil: Pemeran[] = [];
  for (const c of raw) {
    const kunci = `${c.person.id}-${c.character.name}`;
    if (terlihat.has(kunci)) continue;
    terlihat.add(kunci);
    hasil.push({
      id: c.person.id,
      nama: c.person.name,
      peran: c.character.name,
      foto: pakaiHttps(c.person.image?.medium ?? c.person.image?.original),
    });
  }
  return hasil.slice(0, 24);
}

// ---- Fungsi yang dipanggil oleh hooks ----

// Katalog utama: gabungan beberapa halaman, hanya yang punya poster.
export async function fetchKatalog(signal?: AbortSignal): Promise<Film[]> {
  const hasil = await Promise.allSettled(
    HALAMAN_KATALOG.map((p) => getJson<RawShow[]>(`/shows?page=${p}`, signal)),
  );

  const data = hasil.flatMap((h) => (h.status === 'fulfilled' ? h.value : []));
  if (data.length === 0) {
    const gagal = hasil.find((h): h is PromiseRejectedResult => h.status === 'rejected');
    throw gagal?.reason ?? new ApiError('Katalog kosong.', 0);
  }

  return data.map(petakanFilm).filter((f) => f.poster !== null);
}

// Pencarian ke API berdasarkan kata kunci.
export async function cariFilm(kata: string, signal?: AbortSignal): Promise<Film[]> {
  const data = await getJson<{ show: RawShow }[]>(`/search/shows?q=${encodeURIComponent(kata)}`, signal);
  return data.map((d) => petakanFilm(d.show));
}

// Detail satu film berdasarkan ID, sekalian dengan daftar pemeran.
export async function fetchDetailFilm(id: number, signal?: AbortSignal): Promise<FilmDetail> {
  const raw = await getJson<RawShow>(`/shows/${id}?embed=cast`, signal);
  return { ...petakanFilm(raw), pemeran: petakanPemeran(raw._embedded?.cast) };
}
