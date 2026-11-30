import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { config } from '../config';
import { useMyList } from '../context/MyListContext';
import { Icon } from './Icon';

const MENU = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/jelajah', label: 'Jelajah', end: false },
  { to: '/daftar-saya', label: 'Daftar Saya', end: false },
  { to: '/tentang', label: 'Tentang', end: false },
];

export function Navbar() {
  // Local state: menu mobile, kotak cari, kata kunci, dan posisi scroll.
  const [menuBuka, setMenuBuka] = useState(false);
  const [cariBuka, setCariBuka] = useState(false);
  const [kata, setKata] = useState('');
  const [bergulir, setBergulir] = useState(false);

  const { jumlah } = useMyList();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setBergulir(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function kirimCari(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = kata.trim();
    navigate(q ? `/jelajah?q=${encodeURIComponent(q)}` : '/jelajah');
    setCariBuka(false);
    setMenuBuka(false);
  }

  return (
    <header className={`navbar ${bergulir || menuBuka ? 'navbar--solid' : ''}`}>
      <div className="wrap navbar__isi">
        <Link to="/" className="logo" onClick={() => setMenuBuka(false)}>
          <span className="logo__ikon">
            <Icon name="play" size={14} isi />
          </span>
          {config.appName}
        </Link>

        <nav className={`navbar__menu ${menuBuka ? 'navbar__menu--buka' : ''}`} aria-label="Navigasi utama">
          {MENU.map((m) => (
            <NavLink key={m.to} to={m.to} end={m.end} onClick={() => setMenuBuka(false)}>
              {m.label}
              {m.to === '/daftar-saya' && jumlah > 0 && <span className="navbar__jumlah">{jumlah}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__aksi">
          <form className={`navbar__cari ${cariBuka ? 'navbar__cari--buka' : ''}`} onSubmit={kirimCari} role="search">
            <input
              type="search"
              value={kata}
              onChange={(e) => setKata(e.target.value)}
              placeholder="Cari judul..."
              aria-label="Cari judul film"
              tabIndex={cariBuka ? 0 : -1}
            />
            <button
              type={cariBuka ? 'button' : 'submit'}
              aria-label={cariBuka ? 'Tutup pencarian' : 'Buka pencarian'}
              onClick={(e) => {
                if (!cariBuka) {
                  e.preventDefault();
                  setCariBuka(true);
                } else {
                  setCariBuka(false);
                }
              }}
            >
              <Icon name={cariBuka ? 'x' : 'search'} size={20} />
            </button>
          </form>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuBuka ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuBuka}
            onClick={() => setMenuBuka((b) => !b)}
          >
            <Icon name={menuBuka ? 'x' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
