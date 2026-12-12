import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import './styles/theme.css';
import './styles/global.css';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectsSection from './sections/ProjectsSection';

function AppContent() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('pt') ? 'pt-BR' : 'en';

  // The <head> is written per language at build time (scripts/prerender.mjs);
  // this keeps it in sync when the visitor switches language in the page.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t('seo.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('seo.description'));
  }, [lang, t]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('a11y.skipToContent')}
      </a>

      <Header />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
