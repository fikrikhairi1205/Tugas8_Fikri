import type { Film } from '../types';
import { MovieCard } from './MovieCard';

// List rendering: map() dengan key unik
export function MovieGrid({ films }: { films: Film[] }) {
  return (
    <ul className="grid">
      {films.map((f) => (
        <li key={f.id}>
          <MovieCard film={f} />
        </li>
      ))}
    </ul>
  );
}
