import { Link } from 'react-router-dom';
import { useMyList } from '../context/MyListContext';
import type { Film } from '../types';
import { formatRating } from '../utils/format';
import { Badge } from './Badge';
import { Button, btnClass } from './Button';
import { Icon } from './Icon';

// Banner besar di beranda untuk film unggulan.
export function Hero({ film }: { film: Film }) {
  const { ada, toggle } = useMyList();
  const tersimpan = ada(film.id);
  const gambar = film.posterBesar ?? film.poster ?? '';

  return (
    <section className="hero" aria-label="Film unggulan">
      <div className="hero__bg" style={{ backgroundImage: `url(${gambar})` }} aria-hidden="true" />
      <div className="hero__shade" aria-hidden="true" />
      <div className="wrap hero__isi">
        <div className="hero__teks">
          <span className="hero__label">Pilihan hari ini</span>
          <h1>{film.judul}</h1>
          <p className="hero__meta">
            {film.rating !== null && (
              <span className="hero__rating">
                <Icon name="star" size={16} isi /> {formatRating(film.rating)}
              </span>
            )}
            {film.tahun && <span>{film.tahun}</span>}
            {film.genre.slice(0, 3).map((g) => (
              <Badge key={g}>{g}</Badge>
            ))}
          </p>
          <p className="hero__sinopsis">{film.sinopsis}</p>
          <div className="hero__aksi">
            <Link to={`/film/${film.id}`} className={btnClass('primary')}>
              <Icon name="play" size={18} isi /> Lihat detail
            </Link>
            <Button varian="secondary" ikon={tersimpan ? 'check' : 'plus'} aria-pressed={tersimpan} onClick={() => toggle(film)}>
              {tersimpan ? 'Ada di Daftar Saya' : 'Daftar Saya'}
            </Button>
          </div>
        </div>
        <Link to={`/film/${film.id}`} className="hero__poster" aria-label={`Buka detail ${film.judul}`}>
          <img src={gambar} alt={`Poster ${film.judul}`} />
        </Link>
      </div>
    </section>
  );
}
