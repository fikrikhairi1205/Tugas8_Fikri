import { useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Film } from '../types';
import { Icon } from './Icon';
import { MovieCard } from './MovieCard';

interface MovieRowProps {
  judul: string;
  films: Film[];
  lihatSemua?: string;
}

// Baris poster yang bisa digeser horizontal, seperti di Netflix.
export function MovieRow({ judul, films, lihatSemua }: MovieRowProps) {
  const scroller = useRef<HTMLUListElement>(null);

  function geser(arah: 1 | -1) {
    const el = scroller.current;
    if (el) el.scrollBy({ left: arah * el.clientWidth * 0.85, behavior: 'smooth' });
  }

  return (
    <section className="row" aria-label={judul}>
      <div className="wrap row__head">
        <h2>{judul}</h2>
        {lihatSemua && (
          <Link to={lihatSemua} className="row__semua">
            Lihat semua <Icon name="kanan" size={16} />
          </Link>
        )}
      </div>
      <div className="row__body">
        <button type="button" className="row__nav row__nav--kiri" onClick={() => geser(-1)} aria-label={`Geser ${judul} ke kiri`}>
          <Icon name="kiri" size={24} />
        </button>
        <ul className="row__scroller" ref={scroller}>
          {films.map((f) => (
            <li key={f.id}>
              <MovieCard film={f} />
            </li>
          ))}
        </ul>
        <button type="button" className="row__nav row__nav--kanan" onClick={() => geser(1)} aria-label={`Geser ${judul} ke kanan`}>
          <Icon name="kanan" size={24} />
        </button>
      </div>
    </section>
  );
}
