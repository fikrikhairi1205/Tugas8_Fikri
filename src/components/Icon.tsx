import type { ReactNode } from 'react';

export type IconName =
  | 'search' | 'menu' | 'x' | 'play' | 'plus' | 'check' | 'star' | 'bookmark'
  | 'kiri' | 'kanan' | 'info' | 'trash' | 'alert' | 'film' | 'external' | 'reset';

const PATH: Record<IconName, ReactNode> = {
  search: (<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  play: <path d="M7 4.5v15l12-7.5Z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="M20 6 9 17l-5-5" />,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" />,
  bookmark: <path d="M6 3h12v18l-6-4-6 4Z" />,
  kiri: <path d="m15 18-6-6 6-6" />,
  kanan: <path d="m9 18 6-6-6-6" />,
  info: (<><circle cx="12" cy="12" r="9" /><path d="M12 16v-4M12 8h.01" /></>),
  trash: <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />,
  alert: (<><path d="M12 3 2 20h20Z" /><path d="M12 10v4M12 17h.01" /></>),
  film: (<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4" /></>),
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  reset: (<><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></>),
};

interface IconProps {
  name: IconName;
  size?: number;
  isi?: boolean; // true = ikon terisi warna (mis. bintang aktif)
}

export function Icon({ name, size = 18, isi = false }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={isi ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATH[name]}
    </svg>
  );
}
