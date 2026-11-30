import { config } from '../config';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__isi">
        <p>
          <strong>{config.appName}</strong> · {config.penulis} · NIM {config.nim}
        </p>
        <p>
          {config.matkul}. Data dari{' '}
          <a href="https://www.tvmaze.com/api" target="_blank" rel="noreferrer">
            TVmaze API
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
