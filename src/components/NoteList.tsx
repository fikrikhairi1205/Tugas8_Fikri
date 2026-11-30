import type { Catatan } from '../types';
import { formatTanggal } from '../utils/format';
import { Button } from './Button';
import { StarRating } from './StarRating';

interface NoteListProps {
  catatan: Catatan[];
  onHapus: (id: string) => void;
}

export function NoteList({ catatan, onHapus }: NoteListProps) {
  // Conditional rendering: pesan kosong atau daftar catatan
  if (catatan.length === 0) {
    return <p className="muted">Belum ada catatan. Jadi yang pertama menulis!</p>;
  }

  return (
    <ul className="notes">
      {catatan.map((c) => (
        <li key={c.id} className="note">
          <div className="note__atas">
            <strong>{c.nama}</strong>
            <StarRating nilai={c.rating} />
            <time dateTime={c.dibuat}>{formatTanggal(c.dibuat)}</time>
          </div>
          <p>{c.teks}</p>
          <Button varian="ghost" ukuran="sm" ikon="trash" onClick={() => onHapus(c.id)} aria-label={`Hapus catatan dari ${c.nama}`}>
            Hapus
          </Button>
        </li>
      ))}
    </ul>
  );
}
