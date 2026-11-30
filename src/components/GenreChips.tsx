import { Link } from 'react-router-dom';

// Genre yang bisa diklik: membuka halaman Jelajah dengan filter genre di URL.
export function GenreChips({ genre }: { genre: string[] }) {
  if (genre.length === 0) return null;
  return (
    <ul className="chips" aria-label="Genre">
      {genre.map((g) => (
        <li key={g}>
          <Link to={`/jelajah?genre=${encodeURIComponent(g)}`} className="chip">
            {g}
          </Link>
        </li>
      ))}
    </ul>
  );
}
