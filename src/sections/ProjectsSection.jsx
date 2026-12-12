import { useTranslation } from 'react-i18next';
import { linkedProjects } from '../data/projects';
import './ProjectsSection.css';
import { asset } from '../data/site';

function ProjectsSection() {
  const { t } = useTranslation();

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <h2 id="projects-heading" className="section__title projects__heading">{t('projects.title')}</h2>

        <ul className="projects">
          {linkedProjects.map((p) => (
            <li key={p.slug}>
              <a className="project" href={p.demoLink} target="_blank" rel="noopener noreferrer">
                <div className="project__media">
                  <img src={asset(p.cover)} alt="" width="1200" height="750" loading="lazy" decoding="async" />
                </div>
                <div className="project__head">
                  <h3 className="project__name">{p.title}</h3>
                  <span className="project__year mono muted">
                    {p.year}
                    <span className="project__arrow" aria-hidden="true">↗</span>
                    <span className="sr-only">{t('projects.newTab')}</span>
                  </span>
                </div>
                <p className="project__summary">{t(`projectData.${p.slug}.summary`)}</p>
                <p className="project__stack mono muted">
                  {p.technologies.map((tech) => tech.name).join(' · ')}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ProjectsSection;
