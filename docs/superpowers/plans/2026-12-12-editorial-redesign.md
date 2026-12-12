# Redesign editorial — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trocar o visual "gerado por IA" por um layout editorial tipográfico, mantendo i18n, SEO, CV em PDF e tema.

**Architecture:** Mesma app Vite + React + CSS por componente. Tokens num único `theme.css`; seções reescritas como listas em grade de 2 colunas (`.section` com título sticky à esquerda). Skills e Contact somem; o footer vira o contato.

**Tech Stack:** React 19, Vite 6, react-i18next, CSS puro. Sem framework de testes no projeto — verificação por `npm run lint`, `npm run build` e inspeção no navegador (agent-browser) em 1280px e 390px, temas claro e escuro, pt-BR e en.

**Spec:** `docs/superpowers/specs/2026-12-11-editorial-redesign-design.md`

## Global Constraints

- Fontes: Newsreader (display), IBM Plex Sans (texto), IBM Plex Mono (detalhes), via Google Fonts, `display=swap`.
- Claro: bg `#f7f5f0`, texto `#1a1917`, secundário `#5c5850`, linhas `#dedad2`, acento `#b4471f`.
- Escuro: bg `#151413`, texto `#ece8e1`, secundário `#9a958c`, linhas `#2c2a27`, acento `#e07a4f`.
- Proibido: gradientes, sombras decorativas, `backdrop-filter`, eyebrows `// x`, subtítulos de seção, chips coloridos, contadores, animação de entrada, badge pulsando.
- Números permitidos: "5+ anos", "até 75% mais rápido" (e os já presentes nos destaques de experiência). Saem 10+ projetos, 50k+ usuários, 3 países.
- Projetos: só os com `demoLink !== '#'` (Vergo, OxeTech, Yes, SonorIA).
- `prefers-reduced-motion` respeitado; contraste AA; `npm run lint` e `npm run build` passando.
- Copy sempre em pt-BR e en juntos.

## Review Focus

1. Tema sem escolha salva deve seguir o sistema, inclusive ao mudar o tema do SO com a página aberta → teste manual: limpar `localStorage`, alternar SO.
2. Preview de imagem dos projetos não pode aparecer em touch/mobile nem sair da viewport → inspeção em 390px e borda direita em 1280px.
3. Botão "copiar email" sem `navigator.clipboard` (http/inseguro) não pode quebrar → fallback para seleção/`mailto`, sem erro no console.
4. Âncoras `#about`, `#experience`, `#projects`, `#contact` continuam funcionando com header fixo (offset) → clicar cada link do nav.
5. Troca de idioma atualiza todas as strings novas (nenhuma chave crua aparecendo) → alternar PT/EN e procurar texto com ponto tipo `footer.x`.

---

### Task 1: Tokens, tipografia e tema

**Files:**
- Modify: `index.html` (fontes, meta descriptions, JSON-LD de projetos sem Registartt)
- Modify: `src/styles/theme.css` (único lugar dos tokens de cor)
- Modify: `src/styles/global.css` (remove tokens duplicados, `.btn`, `.card`, `.badge`, `.section-*`; adiciona `.section` editorial)
- Modify: `src/context/ThemeContext.jsx`

**Interfaces:**
- Produces: variáveis `--bg`, `--text`, `--text-muted`, `--line`, `--accent`, `--font-display`, `--font-sans`, `--font-mono`; classes `.container`, `.section`, `.section__title`, `.section__body`, `.link-arrow`.
- `ThemeContext` mantém `{ darkMode, toggleTheme }`.

- [ ] Trocar link do Google Fonts para `Newsreader:opsz,wght@6..72,400;6..72,500` + `IBM+Plex+Sans:wght@400;500;600` + `IBM+Plex+Mono:wght@400;500`.
- [ ] `theme.css`: `.light-theme` e `.dark-theme` com os valores da Global Constraints; `:root` igual ao claro (antes do JS rodar).
- [ ] `global.css`: `.section` = `border-top: 1px solid var(--line)`, padding vertical ~`clamp(4rem, 8vw, 7rem)`; em ≥ 900px grid `1fr 3fr` com `.section__title` sticky (`top: 96px`), em mobile 1 coluna.
- [ ] `ThemeContext`: estado inicial = `localStorage.theme` se existir, senão `matchMedia`; só grava no `localStorage` dentro de `toggleTheme`; listener de `change` do `matchMedia` atualiza quando não há escolha salva.
- [ ] `npm run build` passa (seções ainda antigas, só checa que nada quebrou).
- [ ] Commit `style: editorial tokens, typography and theme follow-system`.

### Task 2: Header

**Files:** Modify `src/components/layout/Header.jsx`, `Header.css`, `src/components/theme/ThemeToggle.css`, `src/components/i18n/LanguageSwitcher.css`

- [ ] Logo vira texto "Ulpio Netto" (`--font-display`).
- [ ] `NAV_LINKS`: about, experience, projects, contact (sem skills).
- [ ] Sem `backdrop-filter`/sombra; `--bg` sólido, `border-bottom: 1px solid var(--line)` só quando `scrolled`.
- [ ] Menu mobile sem framer-motion: `nav` condicional, lista vertical simples.
- [ ] Toggle e idioma como texto/ícone monocromático, sem pílulas coloridas.
- [ ] Verificar no navegador 1280/390. Commit `feat(header): editorial header`.

### Task 3: Hero + Sobre

**Files:** Modify `src/sections/HeroSection.jsx/.css`, `src/sections/AboutSection.jsx/.css`, `src/i18n/locales/{pt-BR,en}.json`; Delete `src/hooks/useCountUp.js`

**Interfaces:** Consome `cvData.skills` e `cvData.languages`.

- [ ] Hero: remove badge, grid, overlay, seta, framer-motion. Conteúdo: `h1` "Ulpio Netto" (tamanho moderado), parágrafo display grande `hero.lede`, linha `hero.meta` ("Brasil · disponível para oportunidades"), links texto: Email ↗ (mailto), GitHub ↗, LinkedIn ↗, botão "Baixar CV ↓" (mesma lógica `exportCV`).
- [ ] Sobre: `.section` com título "Sobre"; 2 parágrafos `about.p1/p2` reescritos; `<dl>` "Ferramentas": Linguagens (`skills.languages`), Frameworks (`skills.frameworks`), Dados (`skills.databases`), Infra (`skills.devops`), Idiomas (de `cvData.languages`, "Inglês — fluente" etc.), texto corrido separado por vírgula.
- [ ] i18n: novas chaves `hero.lede`, `hero.meta`, `hero.email`, `about.tools.*`; remover `hero.badge/subtitle/bio/viewProjects/getInTouch/scrollAria`, `about.label/stats/terminal/terminalAria/p3`.
- [ ] Commit `feat: editorial hero and about`.

### Task 4: Experiência

**Files:** Modify `src/sections/ExperienceSection.jsx/.css`, i18n

- [ ] Cada item: grid `9rem 1fr` (mobile empilha): período em mono | empresa (display) · cargo; tipo (Freelance/Projeto pessoal) como texto muted; `<ul>` de destaques com marcador `–`; stack em mono muted (nova chave `stack` por item em `cvData.experience`, ex. Yes: `Go · MySQL · AWS SQS/SNS · Kubernetes · Terraform`).
- [ ] Separador entre itens: `border-top: 1px solid var(--line)`. Sem linha do tempo, sem dots, sem motion.
- [ ] i18n: remove `experience.label/subtitle/timelineAria`.
- [ ] Commit `feat: experience as editorial list`.

### Task 5: Projetos com preview

**Files:** Modify `src/sections/ProjectsSection.jsx/.css`, `src/data/projects.js` (campo `year`), i18n (`projectData.*.summary` de uma linha)

**Interfaces:** `projects.filter(p => p.demoLink && p.demoLink !== '#')`.

- [ ] Linha = `<a>` inteiro: nome (display) | resumo de uma linha | stack mono | ano | ↗. Hover: nome em `--accent`.
- [ ] Preview: um único `<img>` `position: fixed`, `pointer-events: none`, ~280px, segue o cursor via `pointermove` (rAF), só com `@media (hover: hover) and (pointer: fine)`; clamp para não sair da viewport; `aria-hidden`.
- [ ] Anos: Vergo 2025, OxeTech 2021–2025, Yes 2025–2026, SonorIA — usar o que `cvData`/descrição permite; se desconhecido, omitir o ano dessa linha.
- [ ] Commit `feat: projects as linked list with hover preview`.

### Task 6: Footer como contato + limpeza

**Files:** Modify `src/components/layout/Footer.jsx/.css`, `src/App.jsx`, i18n, `package.json`; Delete `src/sections/SkillsSection.*`, `src/sections/ContactSection.*`, `src/services/emailService.js`, `src/main.js`, `src/assets/react.svg`, `src/hooks/useScrollAnimation.js` (se sem uso)

- [ ] Footer `id="contact"`: título display grande `footer.cta`; email grande (mailto) + botão "Copiar" (`navigator.clipboard.writeText`, estado "Copiado" 2s, fallback `mailto` se indisponível); links WhatsApp (`https://wa.me/5582998118668`), GitHub, LinkedIn, CV; linha final "© {ano} Ulpio Netto" + "Voltar ao topo ↑".
- [ ] `App.jsx`: remove Skills/Contact; ordem Hero, About, Experience, Projects.
- [ ] `npm uninstall @emailjs/browser framer-motion` (confirmar `grep -r framer-motion src` vazio antes).
- [ ] i18n: remove `contact.*`, `skills.*` não usados, `footer.builtWith`.
- [ ] `npm run lint && npm run build` limpos. Commit `feat: footer as contact, remove form and dead code`.

### Task 7: Copy nova + verificação final

- [ ] Reescrever pt-BR/en de hero, sobre, footer e resumos de projeto: frases concretas, sem adjetivos vazios, sem travessões em excesso (usar skill humanizer).
- [ ] Rodar Review Focus 1–5 no navegador; screenshots 1280 e 390, claro e escuro.
- [ ] Busca final: `grep -rnE "gradient|backdrop-filter|box-shadow|// " src --include=*.css --include=*.json` sem ocorrências decorativas.
- [ ] Commit `copy: rewrite hero, about, footer and project summaries`.
