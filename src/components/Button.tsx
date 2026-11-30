import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';
import type { IconName } from './Icon';

type Varian = 'primary' | 'secondary' | 'ghost' | 'danger';
type Ukuran = 'md' | 'sm';

// Helper supaya <Link> juga bisa tampil seperti tombol.
export function btnClass(varian: Varian = 'primary', ukuran: Ukuran = 'md'): string {
  return `btn btn--${varian} btn--${ukuran}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  varian?: Varian;
  ukuran?: Ukuran;
  ikon?: IconName;
  children?: ReactNode;
}

// Komponen reusable
export function Button({ varian = 'primary', ukuran = 'md', ikon, children, className = '', type = 'button', ...sisa }: ButtonProps) {
  return (
    <button type={type} className={`${btnClass(varian, ukuran)} ${className}`} {...sisa}>
      {ikon && <Icon name={ikon} size={ukuran === 'sm' ? 16 : 18} />}
      {children}
    </button>
  );
}
