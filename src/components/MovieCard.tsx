import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMyList } from '../context/MyListContext';
import type { Film } from '../types';
import { formatRating, inisial } from '../utils/format';
import { Icon } from './Icon';

// Komponen reusable: kartu poster film (dipakai di beranda, jelajah, dan Daftar Saya).
export function MovieCard({ film }: { film: Film }) {
  const { ada, toggle } = useMyList();
  const [gambarGagal, setGambarGagal] = useState(false);
  const tersimpan = ada(film.id);

  return (
    <article className="movie">
      <Link to={`/film/${film.id}`} className="movie__link">
        <div className="movie__poster">
          {film.poster && !gambarGagal ? (
            <img src={film.poster} alt={`Poster ${film.judul}`} loading="lazy" onError={() => setGambarGagal(true)} />
          ) : (
            <div className="movie__fallback" aria-hidden="true">
              {inisial(film.judul)}
            </div>
          )}
          {film.rating !== null && (
            <span className="movie__rating">
              <Icon name="star" size={12} isi /> {formatRating(film.rating)}
            </span>
          )}
        </div>
        <h3 className="movie__judul">{film.judul}</h3>
        <p className="movie__meta">
          {film.tahun ?? '-'} · {film.genre[0] ?? 'Umum'}
        </p>
      </Link>
      <button
        type="button"
        className="movie__simpan"
        aria-pressed={tersimpan}
        aria-label={tersimpan ? `Hapus ${film.judul} dari Daftar Saya` : `Tambah ${film.judul} ke Daftar Saya`}
        onClick={() => toggle(film)}
      >
        <Icon name={tersimpan ? 'check' : 'plus'} size={16} />
      </button>
    </article>
  );
}
