import { useState } from 'react';
import type { Pemeran } from '../types';
import { inisial } from '../utils/format';

export function CastCard({ pemeran }: { pemeran: Pemeran }) {
  const [gagal, setGagal] = useState(false);

  return (
    <div className="cast">
      {pemeran.foto && !gagal ? (
        <img src={pemeran.foto} alt={pemeran.nama} loading="lazy" onError={() => setGagal(true)} />
      ) : (
        <div className="cast__fallback" aria-hidden="true">
          {inisial(pemeran.nama)}
        </div>
      )}
      <strong>{pemeran.nama}</strong>
      <span>sebagai {pemeran.peran}</span>
    </div>
  );
}
