import { useEffect, useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { MovieGrid } from '../components/MovieGrid';
import { Pagination } from '../components/Pagination';
import { SearchBar } from '../components/SearchBar';
import { SelectField } from '../components/SelectField';
import { SkeletonGrid } from '../components/Skeleton';
import { useBrowseParams } from '../hooks/useBrowseParams';
import { useCatalog } from '../hooks/useCatalog';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFilmSearch } from '../hooks/useFilmSearch';
import type { SortKey, StatusFilter } from '../types';
import { GENRE_PILIHAN, bagiHalaman, filterFilm, urutkanFilm } from '../utils/catalog';

const OPSI_GENRE = [{ nilai: '', label: 'Semua genre' }, ...GENRE_PILIHAN.map((g) => ({ nilai: g, label: g }))];

const OPSI_STATUS: { nilai: StatusFilter; label: string }[] = [
  { nilai: 'semua', label: 'Semua status' },
  { nilai: 'tayang', label: 'Sedang tayang' },
  { nilai: 'tamat', label: 'Tamat' },
];

const OPSI_URUT: { nilai: SortKey; label: string }[] = [
  { nilai: 'populer', label: 'Terpopuler' },
  { nilai: 'rating', label: 'Rating tertinggi' },
  { nilai: 'terbaru', label: 'Tahun terbaru' },
  { nilai: 'judul', label: 'Judul A-Z' },
];

export function BrowsePage() {
  useDocumentTitle('Jelajah');

  // URL state: q, genre, status, sort, page
  const { params, ubah, reset, adaFilter } = useBrowseParams();

  // Form state untuk kotak cari; baru masuk ke URL setelah berhenti mengetik (debounce).
  const [ketikan, setKetikan] = useState(params.q);
  const ketikanTunda = useDebounce(ketikan, 400);

  useEffect(() => {
    if (ketikanTunda.trim() !== params.q) ubah({ q: ketikanTunda.trim() }, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ketikanTunda]);

  // Kalau URL berubah dari luar (tombol Back, tombol Reset), kotak cari ikut berubah.
  useEffect(() => {
    setKetikan(params.q);
  }, [params.q]);

  // Server state: ada kata kunci -> cari ke API, kalau tidak -> katalog.
  const katalog = useCatalog();
  const pencarian = useFilmSearch(params.q);
  const sumber = params.q.trim() ? pencarian : katalog;

  const hasil = useMemo(
    () => urutkanFilm(filterFilm(sumber.data ?? [], params), params.sort),
    [sumber.data, params],
  );
  const halaman = bagiHalaman(hasil, params.page);

  useDocumentTitle(params.q ? `Cari "${params.q}"` : 'Jelajah');

  function gantiHalaman(page: number) {
    ubah({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetSemua() {
    reset();
    setKetikan('');
  }

  return (
    <div className="wrap page">
      <header className="page__head">
        <h1>{params.q ? `Hasil untuk "${params.q}"` : 'Jelajah'}</h1>
        <p className="muted">Cari, saring, dan urutkan film serta serial.</p>
      </header>

      <div className="toolbar">
        <SearchBar nilai={ketikan} onChange={setKetikan} />
        <SelectField label="Genre" nilai={params.genre} opsi={OPSI_GENRE} onChange={(v) => ubah({ genre: v })} />
        <SelectField
          label="Status"
          nilai={params.status}
          opsi={OPSI_STATUS}
          onChange={(v) => ubah({ status: v as StatusFilter })}
        />
        <SelectField label="Urutkan" nilai={params.sort} opsi={OPSI_URUT} onChange={(v) => ubah({ sort: v as SortKey })} />
        {adaFilter && (
          <Button varian="ghost" ikon="reset" onClick={resetSemua}>
            Reset
          </Button>
        )}
      </div>

      {sumber.error ? (
        <ErrorMessage pesan={sumber.error.message} onUlang={sumber.refetch} />
      ) : sumber.loading ? (
        <SkeletonGrid />
      ) : hasil.length === 0 ? (
        <EmptyState
          judul="Tidak ada hasil"
          pesan="Coba kata kunci lain atau longgarkan filter yang sedang dipakai."
          aksi={
            adaFilter ? (
              <Button ikon="reset" onClick={resetSemua}>
                Reset pencarian
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <p className="muted hasil-info" aria-live="polite">
            {halaman.total} judul · halaman {halaman.page} dari {halaman.totalHalaman}
          </p>
          <MovieGrid films={halaman.items} />
          <Pagination page={halaman.page} totalHalaman={halaman.totalHalaman} onChange={gantiHalaman} />
        </>
      )}
    </div>
  );
}
