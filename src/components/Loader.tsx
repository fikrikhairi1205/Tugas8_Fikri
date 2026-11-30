// Indikator loading
export function Loader({ pesan = 'Memuat data...' }: { pesan?: string }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__putar" />
      <span>{pesan}</span>
    </div>
  );
}
