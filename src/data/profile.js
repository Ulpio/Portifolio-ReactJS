// Machine-readable views of cvData (JSON-LD, plain-text resume, llms.txt).
// Built at prerender time so the page, the CV and AI readers share one source.
import { cvData } from './cvData.js';
import { linkedProjects } from './projects.js';
import { CV_FILES } from './cvFiles.js';
import en from '../i18n/locales/en.json';
import pt from '../i18n/locales/pt-BR.json';

const SITE = 'https://ulpionetto.dev';
const copy = { en, pt };
const pick = (field, lang) => (field && typeof field === 'object' && !Array.isArray(field) ? field[lang] ?? field.en : field);

const years = (period) => {
  const [start, end] = period.split(/\s*[–-]\s*/);
  return { start, end: end ?? start };
};

const allSkills = (lang) => [
  ...cvData.skills.languages,
  ...cvData.skills.frameworks,
  ...cvData.skills.databases,
  ...cvData.skills.devops,
  ...pick(cvData.skills.practices, lang),
];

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
    address: { '@type': 'PostalAddress', addressCountry: 'BR' },
    sameAs: [cvData.contact.github, cvData.contact.linkedin],
    knowsAbout: allSkills(lang),
    knowsLanguage: cvData.languages.map((l) => l.lang.en),
    alumniOf: cvData.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
    worksFor: cvData.experience.map((exp) => {
      const { start, end } = years(exp.period);
      return {
        '@type': 'EmployeeRole',
        roleName: pick(exp.role, lang),
        startDate: start,
        endDate: end,
        worksFor: { '@type': 'Organization', name: exp.company },
      };
    }),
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
  en: { summary: 'SUMMARY', skills: 'SKILLS', experience: 'EXPERIENCE', projects: 'PROJECTS', education: 'EDUCATION', languages: 'LANGUAGES' },
  pt: { summary: 'RESUMO', skills: 'HABILIDADES', experience: 'EXPERIÊNCIA', projects: 'PROJETOS', education: 'FORMAÇÃO', languages: 'IDIOMAS' },
};

const SKILL_LABELS = {
  en: { languages: 'Languages', frameworks: 'Frameworks', databases: 'Databases', devops: 'Cloud & DevOps', practices: 'Practices' },
  pt: { languages: 'Linguagens', frameworks: 'Frameworks', databases: 'Bancos de dados', devops: 'Cloud & DevOps', practices: 'Práticas' },
};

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
    [c.email, c.phone, pick(c.location, lang), c.linkedinShort, c.githubShort, 'ulpionetto.dev'].join(' | '),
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
    lines.push(`${exp.company} | ${pick(exp.role, lang)} | ${exp.period}`);
    for (const hl of pick(exp.highlights, lang)) lines.push(`- ${hl}`);
    lines.push('');
  }
  lines.push(h.projects);
  for (const p of sideProjects()) {
    lines.push(`${p.title} | ${p.demoLink}`, `- ${copy[lang].projectData[p.slug].summary}`);
  }
  lines.push('', h.education);
  for (const e of cvData.education) lines.push(`${pick(e.degree, lang)} | ${e.institution} | ${e.period}`);
  lines.push('', h.languages, cvData.languages.map((l) => `${pick(l.lang, lang)}: ${pick(l.level, lang)}`).join(', '), '');
  return lines.join('\n');
}

export function buildLlmsTxt() {
  const c = cvData.contact;
  return [
    `# ${cvData.name}`,
    '',
    `> ${pick(cvData.title, 'en')}, Brazil. ${pick(cvData.summary, 'en')[1]}`,
    '',
    `Location: ${c.location.en} · Contact: ${c.email} · ${c.linkedin} · ${c.github}`,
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
