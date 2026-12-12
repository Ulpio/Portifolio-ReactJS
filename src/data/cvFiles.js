import { BASE_PATH } from './site.js';

// Static CV files generated at build time (see scripts/prerender.mjs).
export const CV_FILES = {
  en: 'Ulpio-Netto-Resume.pdf',
  pt: 'Ulpio-Netto-Curriculo.pdf',
};

export const cvHref = (language) => `${BASE_PATH}${CV_FILES[language?.startsWith('pt') ? 'pt' : 'en']}`;
