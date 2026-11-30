import { Link } from 'react-router-dom';
import { Button, btnClass } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { MovieGrid } from '../components/MovieGrid';
import { useMyList } from '../context/MyListContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function MyListPage() {
  useDocumentTitle('Daftar Saya');
  const { daftar, jumlah, kosongkan } = useMyList();

  return (
    <div className="wrap page">
      <header className="page__head page__head--baris">
        <div>
          <h1>Daftar Saya</h1>
          <p className="muted">{jumlah} judul tersimpan di browser kamu.</p>
        </div>
        {jumlah > 0 && (
          <Button
            varian="ghost"
            ikon="trash"
            onClick={() => {
              if (window.confirm('Kosongkan seluruh Daftar Saya?')) kosongkan();
            }}
          >
            Kosongkan
          </Button>
        )}
      </header>

      {jumlah === 0 ? (
        <EmptyState
          judul="Daftar Saya masih kosong"
          pesan="Tekan tombol + pada poster film untuk menyimpannya di sini."
          aksi={
            <Link to="/jelajah" className={btnClass('primary')}>
              Jelajahi film
            </Link>
          }
        />
      ) : (
        <MovieGrid films={daftar} />
      )}
    </div>
  );
}
