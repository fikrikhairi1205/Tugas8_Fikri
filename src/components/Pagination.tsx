import { Icon } from './Icon';

interface PaginationProps {
  page: number;
  totalHalaman: number;
  onChange: (page: number) => void;
}

// Contoh hasil: [1, '...', 4, 5, 6, '...', 12]
function daftarHalaman(page: number, total: number): (number | '...')[] {
  const wajib = new Set([1, total, page - 1, page, page + 1]);
  const angka = [...wajib].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const hasil: (number | '...')[] = [];
  angka.forEach((n, i) => {
    if (i > 0 && n - angka[i - 1] > 1) hasil.push('...');
    hasil.push(n);
  });
  return hasil;
}

export function Pagination({ page, totalHalaman, onChange }: PaginationProps) {
  if (totalHalaman <= 1) return null;

  return (
    <nav className="pagination" aria-label="Halaman hasil">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Halaman sebelumnya">
        <Icon name="kiri" size={18} />
      </button>
      {daftarHalaman(page, totalHalaman).map((h, i) =>
        h === '...' ? (
          <span key={`titik-${i}`} className="pagination__titik" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={h}
            type="button"
            onClick={() => onChange(h)}
            aria-current={h === page ? 'page' : undefined}
            aria-label={`Halaman ${h}`}
            className={h === page ? 'pagination__aktif' : ''}
          >
            {h}
          </button>
        ),
      )}
      <button type="button" onClick={() => onChange(page + 1)} disabled={page >= totalHalaman} aria-label="Halaman berikutnya">
        <Icon name="kanan" size={18} />
      </button>
    </nav>
  );
}
