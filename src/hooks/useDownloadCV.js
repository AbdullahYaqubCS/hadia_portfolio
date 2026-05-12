import { useState, useCallback } from 'react';
import { profile } from '../data/portfolio';

export function useDownloadCV() {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'done' | 'error'

  const download = useCallback(async () => {
    if (status === 'loading') return;
    setStatus('loading');

    try {
      const res = await fetch(profile.resumeUrl);
      if (!res.ok) throw new Error('not found');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Hadia_Arshad_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setStatus('done');
      setTimeout(() => setStatus('idle'), 3000);
    } catch {
      // Fallback: open in new tab so the user still gets the file
      window.open(profile.resumeUrl, '_blank');
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  }, [status]);

  return { download, status };
}
