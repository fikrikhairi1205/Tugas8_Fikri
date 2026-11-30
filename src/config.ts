// Konfigurasi aplikasi. Nilai dari .env (VITE_*), dengan nilai bawaan kalau kosong.
export const config = {
  appName: import.meta.env.VITE_APP_NAME ?? 'FikriFlix',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'https://api.tvmaze.com',
  penulis: 'Muhammad Fikri Khairi',
  nim: '1247050107',
  matkul: 'Pengembangan Aplikasi Web',
} as const;
