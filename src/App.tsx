import { Route, Routes } from 'react-router-dom';
import { MyListProvider } from './context/MyListContext';
import { NotesProvider } from './context/NotesContext';
import { MainLayout } from './layouts/MainLayout';
import { AboutPage } from './pages/AboutPage';
import { BrowsePage } from './pages/BrowsePage';
import { DetailPage } from './pages/DetailPage';
import { HomePage } from './pages/HomePage';
import { MyListPage } from './pages/MyListPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CatatanTab } from './pages/detail/CatatanTab';
import { PemeranTab } from './pages/detail/PemeranTab';
import { RingkasanTab } from './pages/detail/RingkasanTab';

export default function App() {
  return (
    <MyListProvider>
      <NotesProvider>
        <Routes>
          {/* Route induk: semua halaman memakai MainLayout (nested route) */}
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="jelajah" element={<BrowsePage />} />

            {/* Dynamic route + nested route untuk tab detail */}
            <Route path="film/:id" element={<DetailPage />}>
              <Route index element={<RingkasanTab />} />
              <Route path="pemeran" element={<PemeranTab />} />
              <Route path="catatan" element={<CatatanTab />} />
            </Route>

            <Route path="daftar-saya" element={<MyListPage />} />
            <Route path="tentang" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </NotesProvider>
    </MyListProvider>
  );
}
