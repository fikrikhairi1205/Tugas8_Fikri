import { useMemo } from 'react';
import { ErrorMessage } from '../components/ErrorMessage';
import { Hero } from '../components/Hero';
import { MovieRow } from '../components/MovieRow';
import { SkeletonRow } from '../components/Skeleton';
import { useMyList } from '../context/MyListContext';
import { useCatalog } from '../hooks/useCatalog';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { pilihUnggulan, susunBaris } from '../utils/catalog';

export function HomePage() {
  useDocumentTitle();
  const { data, loading, error, refetch } = useCatalog();
  const { daftar } = useMyList();

  const unggulan = useMemo(() => (data ? pilihUnggulan(data) : null), [data]);
  const baris = useMemo(() => (data ? susunBaris(data) : []), [data]);

  if (error) {
    return (
      <div className="wrap page">
        <ErrorMessage pesan={error.message} onUlang={refetch} />
      </div>
    );
  }

  if (loading || !data) {
    return (
      <>
        <div className="hero hero--skeleton skeleton" aria-hidden="true" />
        <SkeletonRow />
        <SkeletonRow />
      </>
    );
  }

  return (
    <>
      {unggulan && <Hero film={unggulan} />}
      <div className="rows">
        {daftar.length > 0 && <MovieRow judul="Daftar Saya" films={daftar} lihatSemua="/daftar-saya" />}
        {baris.map((b) => (
          <MovieRow key={b.id} judul={b.judul} films={b.films} lihatSemua={b.lihatSemua} />
        ))}
      </div>
    </>
  );
}
