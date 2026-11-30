import { useEffect } from 'react';
import { config } from '../config';

export function useDocumentTitle(judul?: string) {
  useEffect(() => {
    document.title = judul ? `${judul} · ${config.appName}` : config.appName;
  }, [judul]);
}
