import { Icon } from './Icon';

interface SearchBarProps {
  nilai: string;
  onChange: (nilai: string) => void;
  placeholder?: string;
}

// Kotak pencarian (controlled input) dengan tombol hapus.
export function SearchBar({ nilai, onChange, placeholder = 'Cari judul film atau serial...' }: SearchBarProps) {
  return (
    <label className="searchbar">
      <Icon name="search" size={18} />
      <span className="sr-only">Cari film</span>
      <input type="search" value={nilai} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {nilai && (
        <button type="button" onClick={() => onChange('')} aria-label="Hapus kata kunci">
          <Icon name="x" size={16} />
        </button>
      )}
    </label>
  );
}
