import { Link } from 'react-router-dom';
import { btnClass } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Halaman tidak ditemukan');
  return (
    <div className="wrap page">
      <EmptyState
        judul="404 · Halaman tidak ditemukan"
        pesan="Alamat yang kamu buka tidak ada."
        aksi={
          <Link to="/" className={btnClass('primary')}>
            Kembali ke beranda
          </Link>
        }
      />
    </div>
  );
}
