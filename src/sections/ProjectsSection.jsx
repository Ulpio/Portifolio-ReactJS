import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { linkedProjects } from '../data/projects';
import './ProjectsSection.css';

const PREVIEW_W = 320;
const PREVIEW_H = 200;
const OFFSET = 24;

// Floating screenshot that follows the pointer on devices with a fine pointer.
function usePointerPreview() {
  const ref = useRef(null);
  const frame = useRef(0);
  const [enabled, setEnabled] = useState(false);
  const [src, setSrc] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const move = (e) => {
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      // Flip to the left of / above the cursor near the viewport edges.
      const x = clientX + OFFSET + PREVIEW_W > window.innerWidth ? clientX - OFFSET - PREVIEW_W : clientX + OFFSET;
      const y = Math.min(Math.max(clientY - PREVIEW_H / 2, 8), window.innerHeight - PREVIEW_H - 8);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  };

  const handlers = (image) =>
    enabled
      ? {
          onPointerEnter: (e) => { setSrc(image); move(e); },
          onPointerMove: move,
          onPointerLeave: () => setSrc(null),
        }
      : {};

  const preview = enabled ? (
    <div ref={ref} className={`projects__preview${src ? ' is-visible' : ''}`} aria-hidden="true">
      {src && <img src={src} alt="" width={PREVIEW_W} height={PREVIEW_H} />}
    </div>
  ) : null;

  return { handlers, preview };
}

function ProjectsSection() {
  const { t } = useTranslation();
  const { handlers, preview } = usePointerPreview();

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container section__grid">
        <h2 id="projects-heading" className="section__title">{t('projects.title')}</h2>

        <ul className="projects">
          {linkedProjects.map((p) => (
            <li key={p.slug}>
              <a
                className="projects__row"
                href={p.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                {...handlers(`/${p.imageUrl}`)}
              >
                <span className="projects__name">{p.title}</span>
                <span className="projects__summary">{t(`projectData.${p.slug}.summary`)}</span>
                <span className="projects__stack mono muted">
                  {p.technologies.map((tech) => tech.name).join(' · ')}
                </span>
                <span className="projects__year mono muted">
                  {p.year}
                  <span className="projects__arrow" aria-hidden="true">↗</span>
                  <span className="sr-only">{t('projects.newTab')}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {preview}
    </section>
  );
}

export default ProjectsSection;
