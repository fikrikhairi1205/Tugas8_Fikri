import { useNoteForm } from '../hooks/useNoteForm';
import { BATAS } from '../utils/validation';
import type { NilaiCatatan } from '../utils/validation';
import { Button } from './Button';
import { StarRating } from './StarRating';

interface NoteFormProps {
  onSimpan: (nilai: NilaiCatatan) => void;
}

// Formulir catatan: controlled components + validasi + pesan error.
// Logikanya ada di hook useNoteForm, komponen ini hanya mengurus tampilan.
export function NoteForm({ onSimpan }: NoteFormProps) {
  const { nilai, galat, berhasil, ubah, ubahRating, keluarFokus, kirim } = useNoteForm(onSimpan);

  return (
    <form className="form" onSubmit={kirim} noValidate>
      <div className="field">
        <label htmlFor="catatan-nama">Nama kamu</label>
        <input
          id="catatan-nama"
          name="nama"
          type="text"
          value={nilai.nama}
          onChange={ubah}
          onBlur={keluarFokus}
          maxLength={40}
          placeholder="Mis. Fikri"
          aria-invalid={Boolean(galat.nama)}
          aria-describedby={galat.nama ? 'err-nama' : undefined}
        />
        {galat.nama && (
          <p id="err-nama" className="field__galat" role="alert">
            {galat.nama}
          </p>
        )}
      </div>

      <div className="field">
        <span className="field__label">Rating kamu</span>
        <StarRating nilai={nilai.rating} onChange={ubahRating} label="Rating kamu" />
        {galat.rating && (
          <p className="field__galat" role="alert">
            {galat.rating}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="catatan-teks">Catatan</label>
        <textarea
          id="catatan-teks"
          name="teks"
          rows={4}
          value={nilai.teks}
          onChange={ubah}
          onBlur={keluarFokus}
          placeholder="Tulis kesan atau catatan tentang tontonan ini..."
          aria-invalid={Boolean(galat.teks)}
          aria-describedby={galat.teks ? 'err-teks' : undefined}
        />
        <div className="field__bawah">
          {galat.teks ? (
            <p id="err-teks" className="field__galat" role="alert">
              {galat.teks}
            </p>
          ) : (
            <span />
          )}
          <span className="field__hitung">
            {nilai.teks.length}/{BATAS.teksMaks}
          </span>
        </div>
      </div>

      <div className="form__aksi">
        <Button type="submit" ikon="plus">
          Simpan catatan
        </Button>
        {berhasil && (
          <p className="form__berhasil" role="status">
            Catatan tersimpan.
          </p>
        )}
      </div>
    </form>
  );
}
