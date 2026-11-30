import { Badge } from '../components/Badge';
import { config } from '../config';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ROUTE = [
  { path: '/', ket: 'Beranda: banner unggulan dan baris film (Layout + index route)' },
  { path: '/jelajah', ket: 'Search, filter, sorting, pagination (URL state)' },
  { path: '/film/:id', ket: 'Dynamic route: detail film berdasarkan ID di URL' },
  { path: '/film/:id/pemeran', ket: 'Nested route: tab Pemeran (juga index = Ringkasan dan /catatan)' },
  { path: '/daftar-saya', ket: 'Film yang disimpan (Context API)' },
  { path: '/tentang', ket: 'Halaman penjelasan ini' },
  { path: '*', ket: 'Halaman 404' },
];

const STATE = [
  { jenis: 'Local state', alat: 'useState', contoh: 'Menu mobile dan kotak cari di Navbar, gambar gagal dimuat di MovieCard.' },
  { jenis: 'Global state', alat: 'Context API', contoh: 'MyListContext (Daftar Saya) dan NotesContext (catatan), dipakai di banyak halaman.' },
  { jenis: 'Server state', alat: 'useFetch', contoh: 'Katalog, hasil pencarian, dan detail dari API: loading, error, cache, refetch.' },
  { jenis: 'URL state', alat: 'useSearchParams', contoh: 'Halaman Jelajah: ?q=...&genre=...&status=...&sort=...&page=...' },
  { jenis: 'Form state', alat: 'useNoteForm', contoh: 'Formulir catatan: nilai input, validasi, pesan error.' },
];

const HOOKS = [
  { nama: 'useFetch', ket: 'Mengambil data + loading/error/cache/pembatalan request' },
  { nama: 'useCatalog, useFilmSearch, useFilmDetail', ket: 'Pembungkus useFetch untuk tiap kebutuhan data' },
  { nama: 'useBrowseParams', ket: 'Membaca dan mengubah parameter di URL' },
  { nama: 'useDebounce', ket: 'Menunda pencarian sampai berhenti mengetik' },
  { nama: 'useNoteForm', ket: 'Logika form: validasi dan status input' },
  { nama: 'useLocalStorage, useDocumentTitle', ket: 'Simpan data di browser, atur judul tab' },
];

const FOLDER = [
  { nama: 'components/', ket: 'Komponen tampilan reusable (MovieCard, MovieRow, Pagination, NoteForm, dll)' },
  { nama: 'pages/', ket: 'Satu file per halaman, termasuk pages/detail/ untuk nested route' },
  { nama: 'layouts/', ket: 'MainLayout: Navbar + Outlet + Footer' },
  { nama: 'hooks/', ket: 'Custom hooks (logika yang dipakai ulang)' },
  { nama: 'services/', ket: 'Semua pemanggilan API (api.ts dan filmService.ts)' },
  { nama: 'context/', ket: 'Provider dan hook untuk global state' },
  { nama: 'utils/', ket: 'Fungsi murni: filter, sort, pagination, format, validasi' },
];

export function AboutPage() {
  useDocumentTitle('Tentang');

  return (
    <div className="wrap page about">
      <header className="page__head">
        <h1>Tentang {config.appName}</h1>
        <p className="muted">
          {config.penulis} · NIM {config.nim} · {config.matkul}
        </p>
      </header>

      <section className="about__blok">
        <h2>Routing (React Router)</h2>
        <ul className="daftar-info">
          {ROUTE.map((r) => (
            <li key={r.path}>
              <Badge tone="aksen">{r.path}</Badge>
              <span>{r.ket}</span>
            </li>
          ))}
        </ul>
        <p className="muted">
          Semua perpindahan memakai client-side routing (<code>Link</code> dan <code>NavLink</code>), jadi halaman tidak
          dimuat ulang penuh.
        </p>
      </section>

      <section className="about__blok">
        <h2>State management</h2>
        <ul className="daftar-info">
          {STATE.map((s) => (
            <li key={s.jenis}>
              <strong>
                {s.jenis} <small>({s.alat})</small>
              </strong>
              <span>{s.contoh}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="about__blok">
        <h2>API</h2>
        <p>
          Data berasal dari <a href="https://www.tvmaze.com/api" target="_blank" rel="noreferrer">TVmaze API</a> (gratis,
          tanpa API key). Pemanggilan <code>fetch</code> dikumpulkan di folder <code>services</code>, lalu data mentahnya
          dirapikan menjadi tipe <code>Film</code> sebelum dipakai oleh tampilan. Aplikasi menampilkan indikator loading,
          pesan error dengan tombol coba lagi, dan tampilan khusus saat data kosong.
        </p>
      </section>

      <section className="about__blok">
        <h2>Custom hooks</h2>
        <ul className="daftar-info">
          {HOOKS.map((h) => (
            <li key={h.nama}>
              <strong>{h.nama}</strong>
              <span>{h.ket}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="about__blok">
        <h2>Struktur folder</h2>
        <ul className="daftar-info">
          {FOLDER.map((f) => (
            <li key={f.nama}>
              <code>{f.nama}</code>
              <span>{f.ket}</span>
            </li>
          ))}
        </ul>
        <p className="muted">
          Pemisahan tanggung jawab: tampilan (components/pages), logika (hooks/utils), dan akses API (services) berada di
          tempat terpisah.
        </p>
      </section>
    </div>
  );
}
