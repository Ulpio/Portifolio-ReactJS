/**
 * Single source for the site's Experience section, the CV PDF, the plain-text
 * resume, JSON-LD and llms.txt (see src/data/profile.js).
 *
 * `summary` is the one-line result shown on the site; `logo` is a
 * single-color mark in public/logos (null: the name is set as a wordmark).
 *
 * `employment` is the kind of contract, so overlapping dates explain
 * themselves (null: not stated). `previous` is an earlier role at the same
 * company.
 *
 * Dates: `start`/`end` are ISO (YYYY or YYYY-MM); `end: null` means current.
 * Use periodLabel() to display them.
 */

import { SITE_URL } from './site.js';

export const cvData = {
  name: 'Ulpio Netto',

  contact: {
    email: 'ulpionetto0@gmail.com',
    phone: '+55 82 9 9811-8668',
    city: 'Maceió',
    region: 'AL',
    location: { en: 'Maceió, Brazil', pt: 'Maceió, Brasil' },
    workMode: {
      en: 'Open to remote, hybrid or on-site roles, and to relocation',
      pt: 'Aberto a remoto, híbrido ou presencial, e a realocação',
    },
    linkedin: 'https://linkedin.com/in/ulpionetto',
    linkedinShort: 'linkedin.com/in/ulpionetto',
    github: 'https://github.com/Ulpio',
    githubShort: 'github.com/Ulpio',
    website: SITE_URL,
    whatsapp: 'https://wa.me/5582998118668',
  },

  title: {
    en: 'Backend Software Engineer',
    pt: 'Engenheiro de Software Backend',
  },

  summary: {
    en: [
      'Backend software engineer building, since 2022, REST APIs, microservices and cloud infrastructure in Go and Java, with PostgreSQL, MySQL, Docker, Kubernetes and AWS. Currently at Nio, maintaining legacy Java / Spring Boot microservices and building newer services in TypeScript, JavaScript and Go.',
      'Has led two teams: a 4-person backend team that moved a state-government platform with 20,000+ users from JavaScript to Go, cutting average API response time from 200 ms to 60 ms, and a multidisciplinary team (AI, frontend, backend, research) that shipped the SonorIA MVP.',
    ],
    pt: [
      'Engenheiro de software backend que constrói, desde 2022, APIs REST, microsserviços e infraestrutura em nuvem com Go e Java, PostgreSQL, MySQL, Docker, Kubernetes e AWS. Hoje na Nio, mantendo microsserviços legados em Java / Spring Boot e desenvolvendo serviços mais novos em TypeScript, JavaScript e Go.',
      'Liderou dois times: um time de backend de 4 pessoas que migrou de JavaScript para Go uma plataforma do governo estadual com mais de 20 mil usuários, reduzindo o tempo médio de resposta da API de 200 ms para 60 ms, e um time multidisciplinar (IA, frontend, backend, pesquisa) que entregou o MVP da SonorIA.',
    ],
  },

  skills: {
    languages: ['Go (Golang)', 'Java', 'JavaScript', 'TypeScript', 'Python', 'Node.js', 'SQL'],
    databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Amazon RDS'],
    frameworks: ['Gin', 'SQLC', 'GORM', 'Spring Boot', 'React', 'FastAPI', 'Next.js'],
    devops: ['AWS (EC2, S3, SQS, SNS, RDS)', 'Docker', 'Kubernetes', 'Terraform', 'Nginx', 'GitHub Actions', 'ArgoCD', 'CI/CD'],
    practices: {
      en: ['Microservices Architecture', 'REST API Design', 'Event-Driven Architecture', 'Infrastructure as Code', 'GitOps', 'Observability (OpenTelemetry, Jaeger)', 'Technical Leadership', 'Agile / Scrum'],
      pt: ['Arquitetura de Microsserviços', 'Design de APIs REST', 'Arquitetura Orientada a Eventos', 'Infraestrutura como Código', 'GitOps', 'Observabilidade (OpenTelemetry, Jaeger)', 'Liderança Técnica', 'Ágil / Scrum'],
    },
  },

  education: [
    {
      degree: {
        en: 'Bachelor of Computer Science',
        pt: 'Bacharelado em Ciência da Computação',
      },
      institution: 'Afya Unima',
      start: '2022',
      end: '2026',
      status: { en: 'Completed', pt: 'Concluído' },
    },
  ],

  experience: [
    {
      slug: 'nio',
      logo: '/logos/nio.webp',
      summary: { en: 'I look after legacy Spring Boot microservices and build new ones in Go and TypeScript.', pt: 'Cuido de microsserviços legados em Spring Boot e desenvolvo novos em Go e TypeScript.' },
      company: 'Nio',
      start: '2026-07',
      end: null,
      role: { en: 'Software Engineer (Mid-level)', pt: 'Engenheiro de Software Pleno' },
      employment: { en: 'Permanent', pt: 'CLT' },
      stack: 'Java · Spring Boot · TypeScript · JavaScript · Go',
      highlights: {
        en: [
          'Maintain legacy microservices in Java with Spring Boot',
          'Build and maintain newer microservices in TypeScript, JavaScript and Go, with the language chosen per service',
        ],
        pt: [
          'Manutenção de microsserviços legados em Java com Spring Boot',
          'Desenvolvimento e manutenção de microsserviços mais novos em TypeScript, JavaScript e Go, com a linguagem definida por serviço',
        ],
      },
    },
    {
      slug: 'sonoria',
      logo: '/logos/sonoria.webp',
      summary: { en: 'Delivered the MVP of an AI tool for hearing exams, coordinating AI, frontend, backend and research.', pt: 'Entrega do MVP de IA para exames auditivos, coordenando IA, frontend, backend e pesquisa.' },
      company: 'SonorIA',
      start: '2026-02',
      end: '2026-12',
      role: { en: 'Tech Lead', pt: 'Tech Lead' },
      employment: { en: 'Freelance', pt: 'Freelance' },
      stack: 'Node.js · TypeScript · Python · FastAPI · Next.js · PostgreSQL',
      highlights: {
        en: [
          'Led the delivery of the MVP of an AI platform that analyzes auditory electrophysiology exams (ABR, CAEP, VEMP) to support clinicians',
          'Coordinated a multidisciplinary team across AI, frontend, backend and research',
        ],
        pt: [
          'Liderei a entrega do MVP de uma plataforma com IA que analisa exames eletrofisiológicos auditivos (PEATE, PEAC, VEMP) para apoiar profissionais de saúde',
          'Coordenei um time multidisciplinar de IA, frontend, backend e pesquisa',
        ],
      },
    },
    {
      slug: 'yes',
      logo: '/logos/yes.webp',
      summary: { en: 'Data privacy under LGPD (Brazil\'s GDPR equivalent), with 100% of sensitive-data access audited; asynchronous reports over SQS.', pt: 'Privacidade LGPD com 100% dos acessos sensíveis auditados; relatórios assíncronos via SQS.' },
      company: 'Yes Technology',
      start: '2025-09',
      end: '2026-06',
      role: { en: 'Backend Software Engineer', pt: 'Engenheiro de Software Backend' },
      employment: { en: 'Permanent', pt: 'CLT' },
      stack: 'Go · TypeScript · MySQL · PostgreSQL · AWS SQS/SNS · S3 · Kubernetes · Terraform · ArgoCD',
      highlights: {
        en: [
          'Designed and shipped a field-level privacy system (LGPD, Brazil\'s GDPR equivalent) that audits 100% of sensitive-data access, with a justified-access flow, masking, and an audit trail in Go, rolled out gradually behind a feature flag',
          'Built an asynchronous report-generation microservice in Go from scratch (PDF/XLS), processing hundreds of reports per month via AWS SQS/SNS, with S3 storage and a TypeScript CLI running on Kubernetes',
          "Implemented object-level access control that met the client's compliance requirement, covering the MySQL schema, business logic, and UUID-traceable error messages, validated by integration tests",
          'Evolved the MySQL master-data layer with dozens of versioned migrations (Objectclass/Relationclass model), fixing referential integrity and translations',
          'Maintained the Kubernetes (Istio) deployment on AWS via Terraform and GitOps (ArgoCD), with distributed tracing (OpenTelemetry/Jaeger) and structured logging',
        ],
        pt: [
          'Projetei e entreguei um sistema de privacidade a nível de campo (LGPD) que audita 100% dos acessos a dados sensíveis, com fluxo de acesso justificado, mascaramento e trilha de auditoria em Go, liberado gradualmente via feature-flag',
          'Criei do zero um microsserviço em Go de geração assíncrona de relatórios (PDF/XLS), processando centenas de relatórios por mês via AWS SQS/SNS, com storage em S3 e um CLI TypeScript rodando em Kubernetes',
          'Implementei controle de acesso a nível de objeto que atendeu a requisito de compliance do cliente, cobrindo schema MySQL, regra de negócio e erros rastreáveis por UUID, validado por testes de integração',
          'Evoluí a camada de master data em MySQL com dezenas de migrations versionadas (modelo Objectclass/Relationclass), corrigindo integridade referencial e traduções',
          'Sustentei o deploy em Kubernetes (Istio) na AWS via Terraform e GitOps (ArgoCD), com tracing distribuído (OpenTelemetry/Jaeger) e logs estruturados',
        ],
      },
    },
    {
      slug: 'guia',
      logo: '/logos/guia.webp',
      summary: { en: 'Backend for the MVP of an AI travel-itinerary platform, in Go and Java.', pt: 'Backend do MVP de roteiros de viagem com IA, em Go e Java.' },
      company: 'guIA Travel Hub',
      start: '2025-06',
      end: '2025-10',
      role: { en: 'Backend Developer', pt: 'Desenvolvedor Backend' },
      employment: { en: 'Freelance', pt: 'Freelance' },
      stack: 'Go · Java · PostgreSQL · AWS EC2 · S3',
      highlights: {
        en: [
          'Hired to architect and deliver the MVP backend in Go/Java for an AI-powered travel itinerary platform',
          'Built dynamic itinerary generation engine integrating external tourism APIs and AI recommendations',
          'Designed PostgreSQL schema for multi-profile user management (travelers, agencies)',
          'Deployed on AWS EC2 with S3 for asset storage and automated CI/CD pipelines',
        ],
        pt: [
          'Contratado para arquitetar e entregar o MVP backend em Go/Java para plataforma de roteiros de viagem com IA',
          'Construí motor de geração dinâmica de itinerários integrando APIs externas de turismo e recomendações de IA',
          'Projetei schema PostgreSQL para gestão de usuários multi-perfil (viajantes, agências)',
          'Deploy em AWS EC2 com S3 para armazenamento de assets e pipelines CI/CD automatizados',
        ],
      },
    },
    {
      slug: 'registartt',
      logo: null,
      summary: { en: 'Built the platform backend from scratch in Go, with Gin and SQLC.', pt: 'Backend da plataforma do zero em Go, com Gin e SQLC.' },
      company: 'Registartt',
      start: '2024-10',
      end: '2025-03',
      role: { en: 'Backend Software Engineer', pt: 'Engenheiro de Software Backend' },
      employment: { en: 'Freelance', pt: 'Freelance' },
      stack: 'Go · Gin · SQLC · PostgreSQL',
      highlights: {
        en: [
          'Built the platform backend from scratch in Go (Gin, SQLC), delivering a REST API with authentication and authorization',
          'Designed a distributed caching layer and asynchronous task processing to improve throughput',
          'Added structured logging with monitoring dashboards and interactive API documentation',
        ],
        pt: [
          'Construí o backend da plataforma do zero em Go (Gin, SQLC), entregando uma API REST com autenticação e autorização',
          'Projetei uma camada de cache distribuído e processamento assíncrono de tarefas para melhorar o throughput',
          'Adicionei logs estruturados com dashboards de monitoramento e documentação interativa da API',
        ],
      },
    },
    {
      slug: 'oxetech',
      logo: '/logos/oxetech.webp',
      summary: { en: 'Led the 4-person team that moved the API from JavaScript to Go: 200 ms to 60 ms on average, for 20,000+ users.', pt: 'Liderei o time de 4 pessoas que migrou a API de JavaScript para Go: de 200 para 60 ms em média, com 20 mil+ usuários.' },
      company: { en: 'OxeTech (State Government of Alagoas)', pt: 'OxeTech (Governo de Alagoas)' },
      start: '2023-07',
      end: '2025-09',
      role: { en: 'Backend Team Lead', pt: 'Tech Lead de Backend' },
      employment: { en: 'Grant-funded', pt: 'Bolsa' },
      previous: {
        start: '2022-03',
        end: '2023-06',
        role: { en: 'Backend Developer and Instructor', pt: 'Desenvolvedor Backend e Instrutor' },
        employment: { en: 'Grant-funded', pt: 'Bolsa' },
        highlights: {
          en: ['Backend development on the same platform and teaching as an instructor, before taking over the team'],
          pt: ['Desenvolvimento backend na mesma plataforma e aulas como instrutor, antes de assumir a liderança do time'],
        },
      },
      stack: 'Go · Java · Node.js · PostgreSQL · MongoDB · Docker · Kubernetes · AWS',
      highlights: {
        en: [
          'Led a 4-person backend team through the migration of a legacy JavaScript API to Go (50+ endpoints), cutting average response time from 200 ms to 60 ms',
          'Platform serves 20,000+ registered users and about 1,500 visits per day',
          'Coordinated backend, frontend and DevOps workflows',
          'Designed and maintained services in Go, Java and Node.js with PostgreSQL and MongoDB',
          'Managed Docker/Kubernetes deployments on AWS with automated CI/CD pipelines',
          'Taught the OxeTech Go and Spring Boot courses in the first half of 2025',
        ],
        pt: [
          'Liderei um time de backend de 4 pessoas na migração de uma API legada em JavaScript para Go (50+ endpoints), reduzindo o tempo médio de resposta de 200 ms para 60 ms',
          'Plataforma com mais de 20 mil usuários cadastrados e cerca de 1.500 acessos por dia',
          'Coordenei os fluxos de trabalho de backend, frontend e DevOps',
          'Projetei e mantive serviços em Go, Java e Node.js com PostgreSQL e MongoDB',
          'Gerenciei deploys Docker/Kubernetes na AWS com pipelines CI/CD automatizados',
          'Ministrei os cursos de Go e de Spring Boot do OxeTech no primeiro semestre de 2025',
        ],
      },
    },
  ],

  languages: [
    { lang: { en: 'Portuguese', pt: 'Português' }, level: { en: 'Native', pt: 'Nativo' } },
    { lang: { en: 'English', pt: 'Inglês' }, level: { en: 'Fluent', pt: 'Fluente' } },
    { lang: { en: 'Mandarin Chinese', pt: 'Mandarim' }, level: { en: 'Beginner', pt: 'Iniciante' } },
  ],
};

const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
};

/** Localized value from a `{ en, pt }` field, or the field itself. */
export const pick = (field, lang) =>
  field && typeof field === 'object' && !Array.isArray(field) ? field[lang] ?? field.en : field;

const dateLabel = (iso, lang) => {
  const [y, m] = iso.split('-');
  return m ? `${MONTHS[lang][Number(m) - 1]} ${y}` : y;
};

/** "Jul 2026 – Present", "2022 – 2025", "2025". */
export function periodLabel({ start, end }, lang) {
  const from = dateLabel(start, lang);
  if (end === null) return `${from} – ${lang === 'pt' ? 'atual' : 'Present'}`;
  const to = dateLabel(end, lang);
  return from === to ? from : `${from} – ${to}`;
}

/** Roles held at one company, newest first. */
export const rolesOf = (exp) => [exp, ...(exp.previous ? [exp.previous] : [])];

/** Role, dates and kind of contract, in that order, for one-line displays. */
export const roleParts = (role, lang) =>
  [pick(role.role, lang), periodLabel(role, lang), pick(role.employment, lang)].filter(Boolean);
