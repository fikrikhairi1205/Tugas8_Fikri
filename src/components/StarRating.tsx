import { Icon } from './Icon';

interface StarRatingProps {
  nilai: number;
  onChange?: (nilai: number) => void; // kalau ada = bisa diklik (input), kalau tidak = hanya tampilan
  label?: string;
}

// Komponen reusable: tampilan dan input bintang 1-5.
export function StarRating({ nilai, onChange, label = 'Rating' }: StarRatingProps) {
  const bintang = [1, 2, 3, 4, 5];

  if (!onChange) {
    return (
      <span className="stars" role="img" aria-label={`${label}: ${nilai} dari 5`}>
        {bintang.map((b) => (
          <span key={b} className={b <= nilai ? 'stars__on' : 'stars__off'}>
            <Icon name="star" size={16} isi />
          </span>
        ))}
      </span>
    );
  }

  return (
    <div className="stars stars--input" role="radiogroup" aria-label={label}>
      {bintang.map((b) => (
        <button
          key={b}
          type="button"
          role="radio"
          aria-checked={nilai === b}
          aria-label={`${b} bintang`}
          className={b <= nilai ? 'stars__on' : 'stars__off'}
          onClick={() => onChange(b)}
        >
          <Icon name="star" size={26} isi />
        </button>
      ))}
    </div>
  );
}
