import { useTranslation } from 'react-i18next';
import { cvData, pick, roleParts } from '../data/cvData';
import { asset } from '../data/site';
import './ExperienceSection.css';

function ExperienceSection() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('pt') ? 'pt' : 'en';

  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section__head">
          <h2 id="experience-heading" className="section__title">{t('experience.title')}</h2>
          <p className="section__note">{t('experience.span')}</p>
        </div>

        <ol className="xp">
          {cvData.experience.map((exp, i) => {
            const company = pick(exp.company, lang);
            const name = company.split(' (')[0];
            const [role, ...when] = roleParts(exp, lang);
            return (
              <li key={exp.slug} className="xp__item">
                <span className="xp__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="xp__mark">
                  {exp.logo
                    ? <img src={asset(exp.logo)} alt="" height="60" loading="lazy" decoding="async" />
                    : <span className="xp__wordmark" aria-hidden="true">{name.toLowerCase()}</span>}
                </div>
                <h3 className="xp__company">
                  {company}
                  {exp.end === null && <span className="xp__current">{t('experience.current')}</span>}
                </h3>
                <p className="xp__role">{role}</p>
                <p className="xp__period">{when.join(' · ')}</p>
                {exp.previous && (
                  <p className="xp__period">{roleParts(exp.previous, lang).slice(0, 2).join(' · ')}</p>
                )}
                <p className="xp__summary">{pick(exp.summary, lang)}</p>
                <p className="xp__stack">{exp.stack}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default ExperienceSection;
