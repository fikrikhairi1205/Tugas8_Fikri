import { NoteForm } from '../../components/NoteForm';
import { NoteList } from '../../components/NoteList';
import { useNotes } from '../../context/NotesContext';
import { useDetail } from '../DetailPage';

export function CatatanTab() {
  const { film } = useDetail();
  const { untukFilm, tambah, hapus } = useNotes();

  return (
    <div className="tab-isi tab-isi--dua">
      <section>
        <h2>Tulis catatan</h2>
        <p className="muted">Catatan disimpan di browser kamu (localStorage), tidak dikirim ke server.</p>
        <NoteForm onSimpan={(nilai) => tambah(film.id, nilai)} />
      </section>
      <section>
        <h2>Catatan tersimpan</h2>
        <NoteList catatan={untukFilm(film.id)} onHapus={hapus} />
      </section>
    </div>
  );
}
