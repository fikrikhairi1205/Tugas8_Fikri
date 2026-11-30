import { Button } from './Button';
import { Icon } from './Icon';

interface ErrorMessageProps {
  pesan: string;
  onUlang?: () => void;
}

// Pesan error + tombol coba lagi
export function ErrorMessage({ pesan, onUlang }: ErrorMessageProps) {
  return (
    <div className="status-box status-box--error" role="alert">
      <span className="status-box__ikon">
        <Icon name="alert" size={28} />
      </span>
      <h2>Terjadi kesalahan</h2>
      <p>{pesan}</p>
      {onUlang && (
        <Button ikon="reset" onClick={onUlang}>
          Coba lagi
        </Button>
      )}
    </div>
  );
}
