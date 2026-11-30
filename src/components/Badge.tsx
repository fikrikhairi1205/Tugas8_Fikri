import type { ReactNode } from 'react';

// Komponen reusable: label kecil (genre, status, dll).
export function Badge({ children, tone = 'netral' }: { children: ReactNode; tone?: 'netral' | 'aksen' | 'hijau' }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}
