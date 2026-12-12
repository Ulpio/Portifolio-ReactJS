import { useTranslation } from 'react-i18next';
import { cvData, pick, periodLabel } from '../data/cvData';
import './ExperienceSection.css';

function ExperienceSection() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('pt') ? 'pt' : 'en';

  return (
    <section id="experience" className="section inverse" aria-labelledby="experience-heading">
      <div className="container section__grid">
        <h2 id="experience-heading" className="section__title">{t('experience.title')}</h2>

        <ol className="xp">
          {cvData.experience.map((exp) => (
            <li key={exp.slug} className="xp__item">
              <p className="xp__period mono muted">{periodLabel(exp, lang)}</p>
              <article>
                <h3 className="xp__company">{pick(exp.company, lang)}</h3>
                <p className="xp__role">{pick(exp.role, lang)}</p>
                <ul className="xp__highlights">
                  {pick(exp.highlights, lang).map((h) => <li key={h}>{h}</li>)}
                </ul>
                <p className="xp__stack mono muted">{exp.stack}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ExperienceSection;
