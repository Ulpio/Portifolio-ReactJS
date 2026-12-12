import { useTranslation } from 'react-i18next';
import { cvData } from '../data/cvData';
import './AboutSection.css';

function AboutSection() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('pt') ? 'pt' : 'en';
  const { skills, languages } = cvData;

  const tools = [
    ['languages', skills.languages],
    ['frameworks', skills.frameworks],
    ['databases', skills.databases],
    ['infra', skills.devops],
    ['spoken', languages.map((l) => `${l.lang[lang]} (${l.level[lang].toLowerCase()})`)],
  ];

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container section__grid">
        <h2 id="about-heading" className="section__title">{t('about.title')}</h2>

        <div className="about">
          <div className="about__text">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>

          <dl className="about__tools">
            {tools.map(([key, items]) => (
              <div key={key} className="about__tool-row">
                <dt className="muted">{t(`about.tools.${key}`)}</dt>
                <dd>{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
