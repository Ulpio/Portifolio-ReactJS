// CV PDF, rendered at build time (scripts/prerender.mjs).
// Layout rules for ATS parsers: one column, every row is a single text run in
// reading order (company, title, dates), no headers/footers in the text layer,
// built-in fonts only, no hyphenation (it splits keywords). Each role stays
// whole on one page. The slight letterSpacing keeps tight lines from being
// extracted as glued words (pdftotext -raw). Accent color follows the site.
import { Document, Page, View, Text, Link, StyleSheet, Font } from '@react-pdf/renderer';
import { cvData, pick, periodLabel, rolesOf, roleParts } from '../../data/cvData.js';
import { SITE_LABEL } from '../../data/site.js';
import { skillRows, sideProjects, stackList, STACK_LABEL } from '../../data/profile.js';
import en from '../../i18n/locales/en.json';
import pt from '../../i18n/locales/pt-BR.json';

Font.registerHyphenationCallback((word) => [word]);

const ACCENT = '#006b32';
const TEXT = '#111111';
const MUTED = '#55534e';
const LINE = '#cfccc4';

const s = StyleSheet.create({
  page: { paddingVertical: 30, paddingHorizontal: 42, fontSize: 9.5, fontFamily: 'Helvetica', letterSpacing: 0.12, color: TEXT },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 26, letterSpacing: -0.6, marginBottom: 2 },
  title: { fontSize: 11.5, fontFamily: 'Helvetica-Bold', color: ACCENT, marginBottom: 4 },
  contact: { fontSize: 8.5, color: MUTED },
  rule: { borderBottomWidth: 1, borderBottomColor: TEXT, marginTop: 10 },
  section: { marginTop: 10 },
  heading: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 12,
    color: TEXT,
    paddingBottom: 3,
    marginBottom: 6,
    borderBottomWidth: 0.75,
    borderBottomColor: LINE,
  },
  para: { marginBottom: 5 },
  skill: { marginBottom: 3 },
  bold: { fontFamily: 'Helvetica-Bold' },
  job: { marginBottom: 7 },
  jobHead: { fontFamily: 'Helvetica-Bold', fontSize: 10.5 },
  jobMeta: { fontSize: 9, color: MUTED, marginBottom: 3 },
  bullet: { flexDirection: 'row', marginBottom: 3.5 },
  bulletMark: { width: 9, color: ACCENT },
  bulletText: { flex: 1 },
  link: { color: ACCENT, textDecoration: 'none' },
  contactLink: { color: MUTED, textDecoration: 'none' },
  stack: { fontSize: 9, color: MUTED, marginBottom: 3.5 },
});

const L = {
  en: {
    summary: 'Summary', skills: 'Skills', experience: 'Experience', projects: 'Projects',
    education: 'Education', languages: 'Spoken Languages',
    docTitle: 'Ulpio Netto - Backend Software Engineer - Resume',
  },
  pt: {
    summary: 'Resumo', skills: 'Habilidades', experience: 'Experiência', projects: 'Projetos',
    education: 'Formação', languages: 'Idiomas',
    docTitle: 'Ulpio Netto - Engenheiro de Software Backend - Currículo',
  },
};

function Section({ title, children }) {
  return (
    <View style={s.section}>
      <Text style={s.heading}>{title}</Text>
      {children}
    </View>
  );
}

function Bullet({ children }) {
  return (
    <View style={s.bullet}>
      <Text style={s.bulletMark}>–</Text>
      <Text style={s.bulletText}>{children}</Text>
    </View>
  );
}

function Role({ role, lang, company }) {
  return (
    <View style={s.job} wrap={false}>
      <Text style={s.jobHead}>{company}</Text>
      <Text style={s.jobMeta}>{roleParts(role, lang).join('  |  ')}</Text>
      {pick(role.highlights, lang).map((h) => <Bullet key={h}>{h}</Bullet>)}
      {role.stack && <Text style={s.stack}>{STACK_LABEL[lang]}: {stackList(role)}</Text>}
    </View>
  );
}

function CVDocument({ lang = 'en' }) {
  const l = L[lang] ?? L.en;
  const copy = lang === 'pt' ? pt : en;
  const c = cvData.contact;
  const title = pick(cvData.title, lang);

  const workMode = pick(c.workMode, lang);

  return (
    <Document
      title={l.docTitle}
      author={cvData.name}
      subject={`${cvData.name} - ${title}`}
      keywords={skillRows(lang).map(([, items]) => items).join(', ')}
      creator={SITE_LABEL}
      producer={SITE_LABEL}
      language={lang === 'pt' ? 'pt-BR' : 'en'}
    >
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{cvData.name}</Text>
        <Text style={s.title}>{title}</Text>
        <Text style={s.contact}>
          <Link src={`mailto:${c.email}`} style={s.contactLink}>{c.email}</Link>
          {` | ${c.phone} | ${pick(c.location, lang)} | `}
          <Link src={c.linkedin} style={s.contactLink}>{c.linkedinShort}</Link>
          {' | '}
          <Link src={c.github} style={s.contactLink}>{c.githubShort}</Link>
          {' | '}
          <Link src={c.website} style={s.contactLink}>{SITE_LABEL}</Link>
        </Text>
        <Text style={s.contact}>{workMode}</Text>
        <View style={s.rule} />

        <Section title={l.summary}>
          {pick(cvData.summary, lang).map((p) => <Text key={p} style={s.para}>{p}</Text>)}
        </Section>

        <Section title={l.skills}>
          {skillRows(lang).map(([label, items]) => (
            <Text key={label} style={s.skill}>
              <Text style={s.bold}>{label}: </Text>{items}
            </Text>
          ))}
          <Text style={s.skill}>
            <Text style={s.bold}>{l.languages}: </Text>
            {cvData.languages.map((lg) => `${pick(lg.lang, lang)} (${pick(lg.level, lang).toLowerCase()})`).join(', ')}
          </Text>
        </Section>

        <Section title={l.experience}>
          {cvData.experience.map((exp) => (
            <View key={exp.slug}>
              {rolesOf(exp).map((r) => (
                <Role key={r.start} role={r} lang={lang} company={pick(exp.company, lang)} />
              ))}
            </View>
          ))}
        </Section>

        <Section title={l.projects}>
          {sideProjects().map((p) => (
            <View key={p.slug} style={s.job} wrap={false}>
              <Text style={s.jobHead}>{p.title}</Text>
              <Text style={s.jobMeta}>
                <Link src={p.demoLink} style={s.link}>{p.demoLink.replace(/^https?:\/\//, '')}</Link>
                {'  |  '}{p.technologies.map((t) => t.name).join(', ')}
              </Text>
              <Bullet>{copy.projectData[p.slug].summary}</Bullet>
            </View>
          ))}
        </Section>

        <Section title={l.education}>
          {cvData.education.map((e) => (
            <View key={e.institution} style={s.job}>
              <Text style={s.jobHead}>{e.institution}</Text>
              <Text style={s.jobMeta}>{pick(e.degree, lang)}  |  {periodLabel(e, lang)}  |  {pick(e.status, lang)}</Text>
            </View>
          ))}
        </Section>

      </Page>
    </Document>
  );
}

export default CVDocument;
