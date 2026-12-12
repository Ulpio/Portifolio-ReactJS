import { useTranslation } from 'react-i18next';
import { cvData } from '../data/cvData';
import './AboutSection.css';

const VERGO = 'https://github.com/Ulpio/vergo';

function AboutSection() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('pt') ? 'pt' : 'en';
  const { skills, languages } = cvData;

  const tools = [
    ['languages', skills.languages.join(', ')],
    ['frameworks', skills.frameworks.join(', ')],
    ['databases', skills.databases.join(', ')],
    ['infra', skills.devops.join(', ')],
    ['spoken', languages.map((l) => `${l.lang[lang]} (${l.level[lang].toLowerCase()})`).join(', ')],
  ];

  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container grid12">
        <h2 id="about-heading" className="section__title grid12__label">{t('about.title')}</h2>

        <div className="grid12__body about">
          <div className="about__text">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>

          <dl className="about__tools">
            {tools.map(([key, value]) => (
              <div key={key} className="about__row">
                <dt>{t(`about.tools.${key}`)}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div className="about__row">
              <dt>{t('about.tools.openSource')}</dt>
              <dd>
                <a className="link" href={VERGO} target="_blank" rel="noopener noreferrer">
                  Vergo ↗<span className="sr-only"> {t('projects.newTab')}</span>
                </a>
                {' '}{t('projectData.vergo.summary')}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
