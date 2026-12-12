import { useTranslation } from 'react-i18next';
import { cvData } from '../data/cvData';
import './ExperienceSection.css';

function ExperienceSection() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="section inverse" aria-labelledby="experience-heading">
      <div className="container section__grid">
        <h2 id="experience-heading" className="section__title">{t('experience.title')}</h2>

        <ol className="xp">
          {cvData.experience.map((exp) => {
            const role = t(`experience.roles.${exp.slug}.role`);
            const highlights = t(`experience.roles.${exp.slug}.highlights`, { returnObjects: true });
            const typeKey = exp.type && (exp.type.en === 'Freelance' ? 'freelance' : 'personalProject');

            return (
              <li key={exp.slug} className="xp__item">
                <p className="xp__period mono muted">{exp.period}</p>
                <article>
                  <h3 className="xp__company">
                    {t(`experience.roles.${exp.slug}.company`, { defaultValue: exp.company })}
                  </h3>
                  <p className="xp__role">
                    {role}
                    {typeKey && <span className="muted"> · {t(`experience.${typeKey}`)}</span>}
                  </p>
                  {Array.isArray(highlights) && (
                    <ul className="xp__highlights">
                      {highlights.map((h) => <li key={h}>{h}</li>)}
                    </ul>
                  )}
                  <p className="xp__stack mono muted">{exp.stack}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default ExperienceSection;
