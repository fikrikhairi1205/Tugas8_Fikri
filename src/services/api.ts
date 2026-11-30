import { config } from '../config';

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function pesanHttp(status: number): string {
  if (status === 404) return 'Data yang dicari tidak ditemukan.';
  if (status === 429) return 'Terlalu banyak permintaan. Tunggu beberapa detik lalu coba lagi.';
  if (status >= 500) return 'Server sedang bermasalah. Coba lagi nanti.';
  return `Gagal mengambil data (kode ${status}).`;
}

// Pembungkus fetch: satu tempat untuk base URL dan penanganan error HTTP.
export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${config.apiBaseUrl}${path}`, {
      signal,
      headers: { Accept: 'application/json' },
    });
  } catch (err) {
    if (signal?.aborted) throw err; // dibatalkan sengaja, bukan error jaringan
    throw new ApiError('Tidak bisa terhubung ke server. Periksa koneksi internetmu.', 0);
  }

  if (!res.ok) throw new ApiError(pesanHttp(res.status), res.status);

  try {
    return (await res.json()) as T;
  } catch {
    throw new ApiError('Respons dari server tidak bisa dibaca.', res.status);
  }
}
