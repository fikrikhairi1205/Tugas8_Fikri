import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';

// Pindah halaman = scroll ke atas. Pindah tab di halaman detail tidak ikut scroll.
function ScrollKeAtas() {
  const { pathname } = useLocation();
  const kunci = pathname.startsWith('/film/') ? pathname.split('/').slice(0, 3).join('/') : pathname;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [kunci]);

  return null;
}

// Layout utama (parent route): Navbar + isi halaman (<Outlet />) + Footer.
export function MainLayout() {
  return (
    <>
      <ScrollKeAtas />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
