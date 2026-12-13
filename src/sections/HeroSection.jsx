import { useTranslation } from 'react-i18next';
import { cvData } from '../data/cvData';
import { cvHref } from '../data/cvFiles';
import './HeroSection.css';

function HeroSection() {
  const { t, i18n } = useTranslation();
  const { email, github, linkedin, whatsapp } = cvData.contact;

  return (
    <section id="top" className="hero hero-band" aria-labelledby="hero-name">
      <div className="hero__inner container">
        <h1 id="hero-name" className="hero__name">Ulpio<br />Netto</h1>
        <p className="hero__lede">{t('hero.lede')}</p>
        <p className="hero__freelance">{t('hero.freelance')}</p>
        <p className="sr-only">{t('hero.since.sr')}</p>

        <div className="hero__actions">
          <a className="btn btn--light" href={cvHref(i18n.language)} download>{t('hero.downloadCV')}</a>
          <a className="btn btn--outline" href={`mailto:${email}`}>{email}</a>
        </div>

        <div className="hero__since" aria-hidden="true">
          <span className="hero__since-label">{t('hero.since.label')}</span>
          <span className="hero__since-word">{t('hero.since.word')}</span>
          <span className="hero__since-year">2022</span>
          <span className="hero__since-caption">Go · Java · AWS</span>
        </div>

        <ul className="hero__meta">
          <li>{t('hero.meta')}</li>
          <li className="hero__social">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default HeroSection;
