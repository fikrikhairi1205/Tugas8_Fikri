// Kerangka loading ala Netflix: kotak abu-abu berkilau selagi data diambil.
export function SkeletonCard() {
  return (
    <div className="movie movie--skeleton" aria-hidden="true">
      <div className="skeleton movie__poster" />
      <div className="skeleton skeleton--teks" />
      <div className="skeleton skeleton--teks skeleton--pendek" />
    </div>
  );
}

export function SkeletonGrid({ jumlah = 12 }: { jumlah?: number }) {
  return (
    <div className="grid" role="status" aria-label="Memuat daftar film">
      {Array.from({ length: jumlah }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="row" role="status" aria-label="Memuat baris film">
      <div className="wrap row__head">
        <div className="skeleton skeleton--judul" />
      </div>
      <div className="row__scroller">
        {Array.from({ length: 8 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
