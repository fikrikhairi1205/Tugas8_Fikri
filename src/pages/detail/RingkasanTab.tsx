import { useDetail } from '../DetailPage';
import { formatDurasi, labelStatus } from '../../utils/format';

export function RingkasanTab() {
  const { film } = useDetail();

  const info = [
    { label: 'Status', nilai: labelStatus(film.status) },
    { label: 'Tayang perdana', nilai: film.tahun ? String(film.tahun) : '-' },
    { label: 'Durasi', nilai: formatDurasi(film.durasi) },
    { label: 'Bahasa', nilai: film.bahasa ?? '-' },
    { label: 'Jaringan', nilai: film.jaringan ?? '-' },
  ];

  return (
    <div className="tab-isi">
      <section>
        <h2>Sinopsis</h2>
        {/* Conditional rendering */}
        {film.sinopsis ? <p className="sinopsis">{film.sinopsis}</p> : <p className="muted">Sinopsis belum tersedia.</p>}
      </section>
      <section>
        <h2>Informasi</h2>
        <dl className="info">
          {info.map((i) => (
            <div key={i.label}>
              <dt>{i.label}</dt>
              <dd>{i.nilai}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
