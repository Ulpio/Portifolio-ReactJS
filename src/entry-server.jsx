// Build-time entry: renders the page to static HTML per language and writes
// the CV PDFs, so crawlers, AI readers and ATS tools get real content.
import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { renderToFile } from '@react-pdf/renderer';
import i18n from './i18n';
import App from './App';
import CVDocument from './components/cv/CVDocument';
import { CV_FILES } from './data/cvFiles';

export async function renderPage(lng) {
  await i18n.changeLanguage(lng);
  const helmetContext = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <App />
    </HelmetProvider>,
  );
  return { html, t: i18n.t.bind(i18n) };
}

export async function renderCVs(outDir) {
  for (const [lang, file] of Object.entries(CV_FILES)) {
    await renderToFile(<CVDocument lang={lang} />, `${outDir}/${file}`);
  }
}

export { buildJsonLd, buildResumeText, buildLlmsTxt } from './data/profile';
