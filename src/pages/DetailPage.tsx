import { Link, NavLink, Outlet, useOutletContext, useParams } from 'react-router-dom';
import { Badge } from '../components/Badge';
import { Button, btnClass } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { GenreChips } from '../components/GenreChips';
import { Icon } from '../components/Icon';
import { Loader } from '../components/Loader';
import { useMyList } from '../context/MyListContext';
import { useNotes } from '../context/NotesContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFilmDetail } from '../hooks/useFilmDetail';
import { ApiError } from '../services/api';
import type { FilmDetail } from '../types';
import { formatDurasi, formatRating, labelStatus } from '../utils/format';

// Data film dibagikan ke halaman tab (nested route) lewat <Outlet context>.
export interface KonteksDetail {
  film: FilmDetail;
}

export function useDetail() {
  return useOutletContext<KonteksDetail>();
}

export function DetailPage() {
  // Dynamic route: /film/:id
  const { id } = useParams();
  const filmId = Number(id);
  const idValid = Number.isInteger(filmId) && filmId > 0;

  const { data: film, loading, error, refetch } = useFilmDetail(idValid ? filmId : null);
  const { ada, toggle } = useMyList();
  const { jumlahUntuk } = useNotes();

  useDocumentTitle(film?.judul ?? 'Detail');

  if (!idValid || (error instanceof ApiError && error.status === 404)) {
    return (
      <div className="wrap page">
        <EmptyState
          judul="Film tidak ditemukan"
          pesan="Judul dengan ID ini tidak ada. Coba cari lewat halaman Jelajah."
          aksi={
            <Link to="/jelajah" className={btnClass('primary')}>
              Ke halaman Jelajah
            </Link>
          }
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="wrap page">
        <ErrorMessage pesan={error.message} onUlang={refetch} />
      </div>
    );
  }

  if (loading || !film) {
    return (
      <div className="wrap page">
        <Loader pesan="Memuat detail..." />
      </div>
    );
  }

  const tersimpan = ada(film.id);
  const jumlahCatatan = jumlahUntuk(film.id);
  const gambar = film.posterBesar ?? film.poster ?? '';

  return (
    <article>
      <section className="detail-hero">
        {gambar && <div className="hero__bg" style={{ backgroundImage: `url(${gambar})` }} aria-hidden="true" />}
        <div className="hero__shade" aria-hidden="true" />
        <div className="wrap detail-hero__isi">
          <div className="detail-hero__poster">
            {gambar ? <img src={gambar} alt={`Poster ${film.judul}`} /> : <div className="movie__fallback">{film.judul[0]}</div>}
          </div>
          <div className="detail-hero__teks">
            <Link to="/jelajah" className="kembali">
              <Icon name="kiri" size={16} /> Jelajah
            </Link>
            <h1>{film.judul}</h1>
            <p className="hero__meta">
              {film.rating !== null && (
                <span className="hero__rating">
                  <Icon name="star" size={16} isi /> {formatRating(film.rating)}
                </span>
              )}
              {film.tahun && <span>{film.tahun}</span>}
              <span>{formatDurasi(film.durasi)}</span>
              <Badge tone={film.status === 'Running' ? 'hijau' : 'netral'}>{labelStatus(film.status)}</Badge>
            </p>
            <GenreChips genre={film.genre} />
            <div className="hero__aksi">
              <Button ikon={tersimpan ? 'check' : 'plus'} aria-pressed={tersimpan} onClick={() => toggle(film)}>
                {tersimpan ? 'Ada di Daftar Saya' : 'Tambah ke Daftar Saya'}
              </Button>
              {film.situs && (
                <a href={film.situs} target="_blank" rel="noreferrer" className={btnClass('secondary')}>
                  <Icon name="external" size={16} /> Situs resmi
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="wrap detail-isi">
        {/* Nested route: setiap tab adalah child route dari /film/:id */}
        <nav className="tabs" aria-label="Bagian detail">
          <NavLink to="" end>
            Ringkasan
          </NavLink>
          <NavLink to="pemeran">Pemeran</NavLink>
          <NavLink to="catatan">
            Catatan {jumlahCatatan > 0 && <span className="navbar__jumlah">{jumlahCatatan}</span>}
          </NavLink>
        </nav>
        <Outlet context={{ film } satisfies KonteksDetail} />
      </div>
    </article>
  );
}
