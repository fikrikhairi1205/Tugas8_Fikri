import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { BrowseParams, SortKey, StatusFilter } from '../types';

const BAWAAN: BrowseParams = { q: '', genre: '', status: 'semua', sort: 'populer', page: 1 };

const SORT_VALID: SortKey[] = ['populer', 'rating', 'terbaru', 'judul'];
const STATUS_VALID: StatusFilter[] = ['semua', 'tayang', 'tamat'];

function bacaSort(nilai: string | null): SortKey {
  return SORT_VALID.includes(nilai as SortKey) ? (nilai as SortKey) : BAWAAN.sort;
}

function bacaStatus(nilai: string | null): StatusFilter {
  return STATUS_VALID.includes(nilai as StatusFilter) ? (nilai as StatusFilter) : BAWAAN.status;
}

function bacaHalaman(nilai: string | null): number {
  const n = Number.parseInt(nilai ?? '', 10);
  return Number.isNaN(n) || n < 1 ? 1 : n;
}

// URL state: pencarian, filter, urutan, dan halaman disimpan di query string,
// jadi bisa di-bookmark, dibagikan, dan tombol Back/Forward tetap berfungsi.
export function useBrowseParams() {
  const [sp, setSp] = useSearchParams();

  const params: BrowseParams = useMemo(
    () => ({
      q: sp.get('q') ?? '',
      genre: sp.get('genre') ?? '',
      status: bacaStatus(sp.get('status')),
      sort: bacaSort(sp.get('sort')),
      page: bacaHalaman(sp.get('page')),
    }),
    [sp],
  );

  const ubah = useCallback(
    (patch: Partial<BrowseParams>, opsi?: { replace?: boolean }) => {
      setSp(
        (lama) => {
          const baru = new URLSearchParams(lama);
          for (const [kunci, nilai] of Object.entries(patch)) {
            const bawaan = BAWAAN[kunci as keyof BrowseParams];
            if (nilai === bawaan || nilai === '') baru.delete(kunci);
            else baru.set(kunci, String(nilai));
          }
          // ganti filter apa pun -> kembali ke halaman 1
          if (!('page' in patch)) baru.delete('page');
          return baru;
        },
        { replace: opsi?.replace },
      );
    },
    [setSp],
  );

  const reset = useCallback(() => setSp(new URLSearchParams()), [setSp]);

  const adaFilter = params.q !== '' || params.genre !== '' || params.status !== 'semua' || params.sort !== 'populer';

  return { params, ubah, reset, adaFilter };
}
