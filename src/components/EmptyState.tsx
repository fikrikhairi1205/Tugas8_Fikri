import type { ReactNode } from 'react';
import { Icon } from './Icon';

interface EmptyStateProps {
  judul: string;
  pesan: string;
  aksi?: ReactNode;
}

// Tampilan saat data kosong
export function EmptyState({ judul, pesan, aksi }: EmptyStateProps) {
  return (
    <div className="status-box">
      <span className="status-box__ikon">
        <Icon name="film" size={28} />
      </span>
      <h2>{judul}</h2>
      <p>{pesan}</p>
      {aksi}
    </div>
  );
}
