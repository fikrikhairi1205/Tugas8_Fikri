# FikriFlix

Aplikasi web interaktif buat nyari dan nyimpen tontonan, dibuat pakai **React + React Router + Vite + TypeScript**.
Data diambil langsung dari public API ([TVmaze](https://www.tvmaze.com/api), gratis dan tanpa API key).

- **Nama:** Muhammad Fikri Khairi
- **NIM:** 1247050107
- **Website pribadi (demo):** https://tugas8-fikri.vercel.app/
- **Repository:**https://github.com/fikrikhairi1205/Tugas8_Fikri

## Fitur

- Beranda dengan banner unggulan dan baris poster yang bisa digeser (Terpopuler, Rating tertinggi, per genre)
- Halaman **Jelajah**: pencarian, filter genre, filter status, pengurutan, dan pagination
- Halaman **detail** per film (`/film/:id`) dengan tab Ringkasan, Pemeran, dan Catatan
- **Daftar Saya**: simpan film favorit (tombol + di poster), tersimpan di browser
- Formulir **catatan** dengan rating bintang dan validasi
- Loading (skeleton), pesan error + tombol coba lagi, dan tampilan saat data kosong
- Responsif dan tema gelap

## Cara jalanin

```bash
npm install
cp .env.example .env     # PowerShell: Copy-Item .env.example .env
npm run dev
```

| Perintah | Fungsinya |
|---|---|
| `npm run dev` | Mode pengembangan |
| `npm run typecheck` | Cek tipe TypeScript |
| `npm run build` | Build ke folder `dist/` |
| `npm run preview` | Coba hasil build |

## Struktur folder

```
src/
├── components/   # komponen tampilan reusable (MovieCard, MovieRow, Hero, Pagination, NoteForm, ...)
├── pages/        # satu file per halaman
│   └── detail/   # tab di halaman detail (nested route)
├── layouts/      # MainLayout: Navbar + <Outlet /> + Footer
├── hooks/        # custom hooks
├── services/     # semua pemanggilan API
├── context/      # global state (Context API)
├── utils/        # fungsi murni: filter, sort, pagination, format, validasi
├── App.tsx       # daftar route
└── main.tsx      # titik masuk, BrowserRouter
```

Pemisahan tanggung jawab: **tampilan** ada di `components` dan `pages`, **logika** di `hooks` dan `utils`,
**akses API** di `services`. Komponen tidak memanggil `fetch` langsung.

## Penjelasan singkat

### Routing (React Router)

| Path | Halaman |
|---|---|
| `/` | Beranda |
| `/jelajah` | Search, filter, sort, pagination |
| `/film/:id` | **Dynamic route**: detail film dari ID di URL |
| `/film/:id` (index) · `/film/:id/pemeran` · `/film/:id/catatan` | **Nested route**: tab di dalam halaman detail |
| `/daftar-saya` | Film yang disimpan |
| `/tentang` | Penjelasan proyek |
| `*` | Halaman 404 |

Semua halaman berada di dalam route induk `MainLayout` (**nested route**), dan perpindahan halaman memakai
`Link` / `NavLink` (client-side routing, tanpa reload penuh).

### State management

| Jenis | Alat | Dipakai di |
|---|---|---|
| Local state | `useState` | menu mobile dan kotak cari di Navbar, gambar gagal dimuat |
| Global state | Context API | `MyListContext` (Daftar Saya) dan `NotesContext` (catatan) |
| Server state | hook `useFetch` | katalog, hasil pencarian, dan detail dari API (loading, error, cache, refetch) |
| URL state | `useSearchParams` | `?q=&genre=&status=&sort=&page=` di halaman Jelajah |
| Form state | hook `useNoteForm` | formulir catatan (controlled components + validasi) |

### API

`services/api.ts` membungkus `fetch` (base URL dari `.env`, penanganan error HTTP dan jaringan).
`services/filmService.ts` berisi fungsi `fetchKatalog`, `cariFilm`, dan `fetchDetailFilm`, lalu merapikan data
mentah TVmaze menjadi tipe `Film`. Saat ada kata kunci, pencarian dikirim ke endpoint `/search/shows`;
selain itu dipakai katalog dari `/shows`.

### Custom hooks

| Hook | Fungsi |
|---|---|
| `useFetch` | mengambil data: loading, error, cache, pembatalan request, refetch |
| `useCatalog`, `useFilmSearch`, `useFilmDetail` | pembungkus `useFetch` untuk tiap kebutuhan |
| `useBrowseParams` | membaca dan mengubah parameter di URL |
| `useDebounce` | menunda pencarian sampai berhenti mengetik |
| `useNoteForm` | logika form: nilai, validasi, status input |
| `useLocalStorage`, `useDocumentTitle` | simpan data di browser, atur judul tab |

### Komponen reusable

`MovieCard`, `MovieRow`, `MovieGrid`, `Hero`, `Button`, `Badge`, `StarRating`, `SelectField`, `SearchBar`,
`Pagination`, `Loader`, `Skeleton`, `ErrorMessage`, `EmptyState`, dan lainnya di `src/components`.

## Environment variables

```env
VITE_APP_NAME=FILMKU
VITE_API_BASE_URL=https://api.tvmaze.com
```

`.env` tidak di-upload (ada di `.gitignore`); `.env.example` yang di-upload. Semua variabel `VITE_*` ikut
tertanam di hasil build dan terlihat publik, jadi jangan simpan API key rahasia di sini. API TVmaze memang tidak
membutuhkan key.

## Deploy

Aplikasi memakai `BrowserRouter`, jadi server harus mengarahkan semua URL ke `index.html`
(kalau tidak, membuka `/film/1` langsung akan 404). File `vercel.json` sudah menyiapkan hal itu.
Di Vercel: import repo, framework **Vite**, build `npm run build`, output `dist`.

## Screenshot

![Beranda](screenshots/beranda(2).png)
![Jelajah](screenshots/filter.png)
![Jelajah](screenshots/filter(2).png)
![Detail](screenshots/detail.png)
![About](screenshots/about.png)
![Daftar Saya](screenshots/daftar.png)
![Tampilan mobile](screenshots/mobile.png)

---

Muhammad Fikri Khairi · NIM 1247050107
