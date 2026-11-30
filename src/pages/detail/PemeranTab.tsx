import { CastCard } from '../../components/CastCard';
import { useDetail } from '../DetailPage';

export function PemeranTab() {
  const { film } = useDetail();

  if (film.pemeran.length === 0) {
    return <p className="muted tab-isi">Data pemeran belum tersedia untuk judul ini.</p>;
  }

  return (
    <div className="tab-isi">
      <h2>Pemeran</h2>
      <ul className="cast-grid">
        {film.pemeran.map((p) => (
          <li key={`${p.id}-${p.peran}`}>
            <CastCard pemeran={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
