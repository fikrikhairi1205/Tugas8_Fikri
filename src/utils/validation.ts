export interface NilaiCatatan {
  nama: string;
  rating: number;
  teks: string;
}

export type GalatCatatan = Partial<Record<keyof NilaiCatatan, string>>;

export const BATAS = { namaMin: 2, teksMin: 10, teksMaks: 300 } as const;

// Validasi dipisah dari tampilan supaya mudah dites dan dipakai ulang.
export function validasiCatatan(nilai: NilaiCatatan): GalatCatatan {
  const galat: GalatCatatan = {};
  if (nilai.nama.trim().length < BATAS.namaMin) {
    galat.nama = `Nama minimal ${BATAS.namaMin} karakter.`;
  }
  if (nilai.rating < 1 || nilai.rating > 5) {
    galat.rating = 'Pilih rating dari 1 sampai 5.';
  }
  if (nilai.teks.trim().length < BATAS.teksMin) {
    galat.teks = `Catatan minimal ${BATAS.teksMin} karakter.`;
  } else if (nilai.teks.length > BATAS.teksMaks) {
    galat.teks = `Catatan maksimal ${BATAS.teksMaks} karakter.`;
  }
  return galat;
}
