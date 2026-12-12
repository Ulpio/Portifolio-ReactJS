import { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Lazy-loads the PDF renderer only when the visitor asks for the CV.
export function useCVDownload() {
  const { i18n } = useTranslation();
  const [loading, setLoading] = useState(false);

  const download = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const { exportCV } = await import('../services/cvExport.js');
      await exportCV(i18n.language);
    } catch (err) {
      console.error('CV export failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return { download, loading };
}
