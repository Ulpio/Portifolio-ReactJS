import { useTranslation } from 'react-i18next';
import { cvData } from '../data/cvData';
import { useCVDownload } from '../hooks/useCVDownload';
import './HeroSection.css';

function HeroSection() {
  const { t } = useTranslation();
  const cv = useCVDownload();
  const { email, github, linkedin } = cvData.contact;

  return (
    <section id="top" className="hero container" aria-labelledby="hero-name">
      <h1 id="hero-name" className="hero__name">Ulpio Netto</h1>
      <p className="hero__lede">{t('hero.lede')}</p>
      <p className="hero__meta muted">{t('hero.meta')}</p>

      <ul className="hero__links">
        <li><a className="link" href={`mailto:${email}`}>{t('hero.email')}</a></li>
        <li><a className="link" href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
        <li><a className="link" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
        <li>
          <button type="button" className="link" onClick={cv.download} disabled={cv.loading} aria-busy={cv.loading}>
            {cv.loading ? t('hero.generatingCV') : t('hero.downloadCV')}
          </button>
        </li>
      </ul>
    </section>
  );
}

export default HeroSection;
