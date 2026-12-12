import { useTranslation } from 'react-i18next';
import { cvData } from '../data/cvData';
import { cvHref } from '../data/cvFiles';
import './HeroSection.css';

function HeroSection() {
  const { t, i18n } = useTranslation();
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
        <li><a className="link" href={cvHref(i18n.language)} download>{t('hero.downloadCV')}</a></li>
      </ul>
    </section>
  );
}

export default HeroSection;
