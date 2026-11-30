export function formatDurasi(menit: number | null): string {
  if (!menit) return '-';
  if (menit < 60) return `${menit} mnt`;
  const j = Math.floor(menit / 60);
  const m = menit % 60;
  return m ? `${j} j ${m} mnt` : `${j} j`;
}

export function formatRating(rating: number | null): string {
  return rating === null ? '-' : rating.toFixed(1);
}

export function labelStatus(status: string): string {
  if (status === 'Running') return 'Sedang tayang';
  if (status === 'Ended') return 'Tamat';
  if (status === 'To Be Determined') return 'Belum ditentukan';
  if (status === 'In Development') return 'Dalam pengembangan';
  return status;
}

export function formatTanggal(iso: string): string {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function inisial(teks: string): string {
  return teks
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0].toUpperCase())
    .join('');
}
