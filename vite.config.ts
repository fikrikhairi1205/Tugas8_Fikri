import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base '/' dipakai karena aplikasi memakai BrowserRouter (URL seperti /film/1).
// Kalau dipasang di subfolder, ubah base (mis. '/filmku/'), BrowserRouter ikut menyesuaikan lewat BASE_URL.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
