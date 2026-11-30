import { useMemo, useState } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import { validasiCatatan } from '../utils/validation';
import type { GalatCatatan, NilaiCatatan } from '../utils/validation';

const AWAL: NilaiCatatan = { nama: '', rating: 0, teks: '' };

type Tersentuh = Partial<Record<keyof NilaiCatatan, boolean>>;

// Form state: nilai input (controlled), validasi, dan status "sudah disentuh".
// Logika form dipisah dari komponen supaya tampilan tetap bersih.
export function useNoteForm(onSubmit: (nilai: NilaiCatatan) => void) {
  const [nilai, setNilai] = useState<NilaiCatatan>(AWAL);
  const [tersentuh, setTersentuh] = useState<Tersentuh>({});
  const [sudahKirim, setSudahKirim] = useState(false);
  const [berhasil, setBerhasil] = useState(false);

  const galat = useMemo(() => validasiCatatan(nilai), [nilai]);

  // Pesan error baru ditampilkan setelah input disentuh atau form dikirim.
  const galatTampil: GalatCatatan = {};
  (Object.keys(galat) as (keyof NilaiCatatan)[]).forEach((k) => {
    if (tersentuh[k] || sudahKirim) galatTampil[k] = galat[k];
  });

  function ubah(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setNilai((n) => ({ ...n, [name]: value }));
    setBerhasil(false);
  }

  function ubahRating(rating: number) {
    setNilai((n) => ({ ...n, rating }));
    setTersentuh((t) => ({ ...t, rating: true }));
    setBerhasil(false);
  }

  function keluarFokus(e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const nama = e.target.name as keyof NilaiCatatan;
    setTersentuh((t) => ({ ...t, [nama]: true }));
  }

  function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSudahKirim(true);
    if (Object.keys(galat).length > 0) return;

    onSubmit({ ...nilai, nama: nilai.nama.trim(), teks: nilai.teks.trim() });
    setNilai(AWAL);
    setTersentuh({});
    setSudahKirim(false);
    setBerhasil(true);
  }

  return { nilai, galat: galatTampil, berhasil, ubah, ubahRating, keluarFokus, kirim };
}
