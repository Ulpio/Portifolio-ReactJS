import { SITE_URL, SITE_LABEL } from './site.js';
// Machine-readable views of cvData (JSON-LD, plain-text resume, llms.txt).
// Built at prerender time so the page, the CV and AI readers share one source.
import { cvData, pick, periodLabel, rolesOf, roleParts } from './cvData.js';
import { linkedProjects } from './projects.js';
import { CV_FILES } from './cvFiles.js';
import en from '../i18n/locales/en.json';
import pt from '../i18n/locales/pt-BR.json';

const SITE = SITE_URL;
const copy = { en, pt };

const allSkills = (lang) => [
  ...cvData.skills.languages,
  ...cvData.skills.frameworks,
  ...cvData.skills.databases,
  ...cvData.skills.devops,
  ...pick(cvData.skills.practices, lang),
];

const roles = (exp, lang) => rolesOf(exp).map((r) => ({
  '@type': 'OrganizationRole',
  roleName: pick(r.role, lang),
  startDate: r.start,
  ...(r.end ? { endDate: r.end } : {}),
  [r.end === null ? 'worksFor' : 'alumniOf']: { '@type': 'Organization', name: pick(exp.company, 'en') },
}));

export function buildJsonLd(lang, pageUrl) {
  const person = {
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: cvData.name,
    jobTitle: pick(cvData.title, lang),
    description: pick(cvData.summary, lang)[0],
    email: `mailto:${cvData.contact.email}`,
    telephone: cvData.contact.phone.replace(/[^\d+]/g, ''),
    url: `${SITE}/`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: cvData.contact.city,
      addressRegion: cvData.contact.region,
      addressCountry: 'BR',
    },
    sameAs: [cvData.contact.github, cvData.contact.linkedin],
    knowsAbout: allSkills(lang),
    knowsLanguage: cvData.languages.map((l) => l.lang.en),
    // Current roles go under worksFor, past roles and school under alumniOf
    // (schema.org Role pattern), so readers don't take old jobs as current.
    worksFor: cvData.experience.filter((exp) => exp.end === null).flatMap((exp) => roles(exp, lang)),
    alumniOf: [
      ...cvData.experience.filter((exp) => exp.end !== null).flatMap((exp) => roles(exp, lang)),
      ...cvData.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
    ],
    subjectOf: Object.entries(CV_FILES).map(([l, file]) => ({
      '@type': 'DigitalDocument',
      name: l === 'pt' ? 'Currículo (PDF)' : 'Resume (PDF)',
      inLanguage: l === 'pt' ? 'pt-BR' : 'en',
      encodingFormat: 'application/pdf',
      url: `${SITE}/${file}`,
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': pageUrl,
        url: pageUrl,
        inLanguage: lang === 'pt' ? 'pt-BR' : 'en',
        mainEntity: { '@id': `${SITE}/#person` },
      },
      person,
      {
        '@type': 'ItemList',
        name: lang === 'pt' ? 'Projetos' : 'Projects',
        itemListElement: sideProjects().map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'CreativeWork',
            name: p.title,
            description: copy[lang].projectData[p.slug].summary,
            url: p.demoLink,
          },
        })),
      },
    ],
  };
}

const H = {
  en: { summary: 'SUMMARY', skills: 'SKILLS', experience: 'EXPERIENCE', projects: 'PROJECTS', education: 'EDUCATION', languages: 'SPOKEN LANGUAGES' },
  pt: { summary: 'RESUMO', skills: 'HABILIDADES', experience: 'EXPERIÊNCIA', projects: 'PROJETOS', education: 'FORMAÇÃO', languages: 'IDIOMAS' },
};

const SKILL_LABELS = {
  en: { languages: 'Programming Languages', frameworks: 'Frameworks', databases: 'Databases', devops: 'Cloud & DevOps', practices: 'Practices' },
  pt: { languages: 'Linguagens', frameworks: 'Frameworks', databases: 'Bancos de dados', devops: 'Cloud & DevOps', practices: 'Práticas' },
};

export const STACK_LABEL = { en: 'Technologies', pt: 'Tecnologias' };
export const stackList = (role) => role.stack.split(' · ').join(', ');

/** Skill rows shared by the plain-text resume and the PDF. */
export function skillRows(lang) {
  const s = cvData.skills;
  return [
    ['languages', s.languages],
    ['frameworks', s.frameworks],
    ['databases', s.databases],
    ['devops', s.devops],
    ['practices', pick(s.practices, lang)],
  ].map(([key, items]) => [SKILL_LABELS[lang][key], items.join(', ')]);
}

/** Projects not already listed as jobs: avoids duplicate entries for parsers. */
export function sideProjects() {
  const jobs = new Set(cvData.experience.map((e) => e.slug));
  return linkedProjects.filter((p) => !jobs.has(p.slug));
}

export function buildResumeText(lang) {
  const h = H[lang];
  const c = cvData.contact;
  const lines = [
    cvData.name,
    pick(cvData.title, lang),
    [c.email, c.phone, pick(c.location, lang), c.linkedinShort, c.githubShort, SITE_LABEL].join(' | '),
    pick(c.workMode, lang),
    '',
    h.summary,
    ...pick(cvData.summary, lang),
    '',
    h.skills,
    ...skillRows(lang).map(([label, items]) => `${label}: ${items}`),
    '',
    h.experience,
  ];
  for (const exp of cvData.experience) {
    for (const r of rolesOf(exp)) {
      lines.push([pick(exp.company, lang), ...roleParts(r, lang)].join(' | '));
      for (const hl of pick(r.highlights, lang)) lines.push(`- ${hl}`);
      if (r.stack) lines.push(`${STACK_LABEL[lang]}: ${stackList(r)}`);
      lines.push('');
    }
  }
  lines.push(h.projects);
  for (const p of sideProjects()) {
    lines.push(`${p.title} | ${p.demoLink}`, `- ${copy[lang].projectData[p.slug].summary}`);
  }
  lines.push('', h.education);
  for (const e of cvData.education) lines.push(`${pick(e.degree, lang)} | ${e.institution} | ${periodLabel(e, lang)} | ${pick(e.status, lang)}`);
  lines.push('', h.languages, cvData.languages.map((l) => `${pick(l.lang, lang)}: ${pick(l.level, lang)}`).join(', '), '');
  return lines.join('\n');
}

export function buildLlmsTxt() {
  const c = cvData.contact;
  return [
    `# ${cvData.name}`,
    '',
    `> ${pick(cvData.summary, 'en')[0]}`,
    '',
    `Location: ${c.location.en} (${c.workMode.en.toLowerCase()}) · Contact: ${c.email} · ${c.linkedin} · ${c.github}`,
    '',
    '## Resume',
    `- [Resume (plain text, English)](${SITE}/resume.txt)`,
    `- [Resume (PDF, English)](${SITE}/${CV_FILES.en})`,
    `- [Currículo (texto, português)](${SITE}/curriculo.txt)`,
    `- [Currículo (PDF, português)](${SITE}/${CV_FILES.pt})`,
    '',
    '## Pages',
    `- [Portfolio (English)](${SITE}/)`,
    `- [Portfólio (português)](${SITE}/pt/)`,
    '',
    '## Projects',
    ...linkedProjects.map((p) => `- [${p.title}](${p.demoLink}): ${en.projectData[p.slug].summary}`),
    '',
  ].join('\n');
}
