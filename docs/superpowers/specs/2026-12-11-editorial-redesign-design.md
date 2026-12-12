# Redesign editorial do portfólio — design

Data: 2026-12-11 · Status: rascunho para aprovação

## Intenção

O site atual (React 19 + Vite, CSS puro por seção, i18n pt-BR/en, tema claro/escuro, export de CV em PDF) funciona, mas parece gerado por IA: todas as seções seguem o mesmo molde (eyebrow `// label` + título + subtítulo genérico + grade de cards + fade-up escalonado), com paleta GitHub Dark neon, glow radial no hero, badge "ao vivo" pulsando, chips coloridos por marca, contadores animados e um terminal falso.

Objetivo: um portfólio que pareça feito por uma pessoa com critério — guiado por tipografia, denso em conteúdo real, rápido — para recrutadores e tech leads avaliando um desenvolvedor backend (Go/Java).

## Metas

- Eliminar os sinais de IA listados abaixo.
- Layout editorial: tipografia faz o trabalho visual; listas em vez de cards.
- Manter tudo que já funciona: i18n pt-BR/en, SEO (Helmet, hreflang, sitemap), download do CV em PDF, tema claro/escuro, acessibilidade (skip link, aria).
- Menos JS e menos dependências do que hoje.

## Não-metas

- Páginas de estudo de caso por projeto (abordagem B) — fica para depois.
- Adicionar a experiência na Nio — próximo passo, separado.
- Reescrever o gerador de CV em PDF (`CVDocument.jsx`, `cvExport.js`) — intocado.
- Mudar de framework/stack (continua Vite + React + CSS puro).

## Anti-metas (falha mesmo que "funcione")

- Qualquer um dos sinais removidos voltar com outra roupa (ex.: trocar chips coloridos por chips cinza em grade).
- Animações de entrada em toda seção.
- Copy genérica ("Ferramentas que uso no dia a dia", "Tem um projeto em mente?").
- Números sem contexto exibidos como KPI.

## Sinais de IA a remover (inventário)

| Sinal | Local atual | Destino |
|---|---|---|
| Eyebrow `// about me` etc. em todo título | `*.label` nas seções + i18n | Remover |
| Subtítulo genérico em toda seção | `*.subtitle` | Remover |
| Badge "Disponível…" com bolinha pulsando | `HeroSection` | Linha de texto simples no hero |
| Grid + glow radial azul no hero | `HeroSection.css` | Remover |
| `--shadow-glow-blue`, sombras fortes | `theme.css`, `global.css` | Remover; sem sombras decorativas |
| Paleta GitHub Dark neon (`#39d353`, `#58a6ff`) | `theme.css` | Nova paleta (abaixo) |
| Header com vidro (`backdrop-filter`) | `Header.css` | Fundo sólido + borda inferior |
| Chips com cor de marca + ícone de categoria | `SkillsSection` | Seção removida; stack como texto |
| Contadores animados 5+/10+/50k+/3 | `AboutSection` + `useCountUp` | Remover; números verificados entram no texto, com contexto |
| Terminal falso com bolinhas de Mac | `AboutSection` | Remover |
| Seta de scroll pulando | `HeroSection` | Remover |
| Linha do tempo com gradiente + dots | `ExperienceSection.css` | Lista em linhas |
| Fade-up escalonado em tudo | todas as seções | Remover |
| Inter + JetBrains Mono | `index.html`, `global.css` | Nova tipografia (abaixo) |
| Seção de contato com formulário | `ContactSection` | Substituída pelo footer grande |

## Abordagens consideradas

- **A. Editorial/tipográfico** (ref.: bencho.dev, portfólios do land-book) — **escolhida.** Maior distância da cara de IA, rápida, fácil de manter. Risco: depende de copy boa.
- **B. Estudos de caso** (saaspo, boardui, horizonx) — mais profundidade técnica, mas exige conteúdo novo e rotas. Adiada; o layout A deve permitir encaixar links "ler caso" por projeto depois.
- **C. Interação como assinatura** (bencho, 60fps, affectui) — memorável, mas tende a enfeite e pouco ligada a backend. Só se aproveita uma interação discreta: preview de imagem no hover da lista de projetos.

## O design

### Estrutura da página (ordem)

1. Header
2. Hero
3. Sobre (inclui ferramentas)
4. Experiência
5. Projetos
6. Footer/contato

Remove-se `SkillsSection` e `ContactSection`. Nav: Sobre · Experiência · Projetos · Contato (âncora para o footer).

### Grid editorial

Container ~1100px. Cada seção usa 2 colunas no desktop: coluna estreita à esquerda (~1/4) com o título da seção (h2 simples, sticky enquanto a seção rola), conteúdo à direita. No mobile vira 1 coluna. Separação entre seções por uma linha fina (`border-top`), não por fundos alternados.

```
┌──────────────────────────────────────────────────────┐
│ Ulpio Netto            Sobre Experiência Projetos  PT/EN ◐ │
├──────────────────────────────────────────────────────┤
│                                                      │
│  Ulpio Netto                                          │
│  Construo backends em Go e Java que aguentam          │
│  produção — APIs, migrações de legado, infra na AWS.  │
│                                                      │
│  Brasil · aberto a vagas remotas              │
│  Email ↗  GitHub ↗  LinkedIn ↗  Baixar CV ↓           │
│                                                      │
├──────────────────────────────────────────────────────┤
│ Sobre       │ 2–3 parágrafos curtos.                  │
│             │ Ferramentas                             │
│             │ Linguagens   Go, Java, TypeScript, …    │
│             │ Dados        PostgreSQL, MySQL, …       │
│             │ Infra        AWS, Docker, Kubernetes, … │
├──────────────────────────────────────────────────────┤
│ Experiência │ 2024 — hoje   Empresa · Cargo           │
│             │               resumo em 1–2 linhas      │
│             │               • destaques (lista)       │
│             │               Go · PostgreSQL · AWS     │
│             │ ─────────────────────────────────────   │
│             │ 2022 — 2024   …                         │
├──────────────────────────────────────────────────────┤
│ Projetos    │ Vergo        Pagamentos em Go …   2024 ↗│
│             │ ───────────────────────────────────────  │
│             │ OxeTech      …                    2023 ↗│
│             │ (hover: preview da imagem segue cursor) │
├──────────────────────────────────────────────────────┤
│  Vamos conversar.                                     │
│  ulpionetto0@gmail.com   [copiar]                     │
│  WhatsApp · GitHub · LinkedIn · CV                    │
│  ─────────────────────────────────────────────        │
│  © 2026 Ulpio Netto                     ↑ topo        │
└──────────────────────────────────────────────────────┘
```

### Seções

- **Header**: nome à esquerda (link para o topo), links de texto, seletor de idioma e tema. Fundo sólido `--bg`; ao rolar ganha `border-bottom`. Sem blur, sem sombra. Menu mobile continua, simplificado (lista vertical, sem animação chamativa).
- **Hero**: sem badge, sem grid, sem glow, sem seta. Nome + uma frase de posicionamento em tipo grande (display). Linha de localização/disponibilidade em texto simples. Links como texto com seta (↗ externos, ↓ CV). Altura natural, não `100vh`.
- **Sobre**: 2–3 parágrafos reescritos (sem listar a stack inteira — isso vai para "Ferramentas"). "Ferramentas" é uma lista de definição (`<dl>`) com categoria → tecnologias em texto corrido, sem ícones nem cores.
- **Experiência**: cada item é uma linha: período (mono, coluna fixa) | empresa · cargo, tipo (Freelance/Projeto pessoal) como texto discreto, resumo, destaques em `<ul>` simples, stack em texto mono separado por `·`. Fonte de dados: `cvData.experience` + i18n existente.
- **Projetos**: lista de linhas: nome, descrição de uma linha, stack em texto, ano (se disponível nos dados), seta de link quando houver. Linha inteira clicável quando há link. Desktop com ponteiro fino: imagem de preview flutuante seguindo o cursor ao passar sobre a linha. Mobile/touch: sem preview (ou miniatura pequena — decisão do builder). Fonte: `projects.js` + `projectData.*` no i18n.
- **Footer/contato** (ref.: footer.design): bloco grande com chamada curta, email em tipo grande com botão copiar (feedback "copiado" inline), links WhatsApp/GitHub/LinkedIn/CV, e linha final com © e "voltar ao topo". Substitui o formulário.

### Sistema visual

- **Tipografia** (decisão minha): títulos/display em **Newsreader** (serifa editorial), texto em **IBM Plex Sans**, detalhes (períodos, stack) em **IBM Plex Mono**. Escala fluida com `clamp()`. Carregar via Google Fonts com `display=swap`, só pesos usados.
- **Cor** (decisão minha): neutros quentes, um único acento.
  - Claro (padrão novo): fundo `#f7f5f0` (papel), texto `#1a1917`, secundário `#5c5850`, linhas `#dedad2`, acento `#b4471f` (terracota) só em links/hover/foco.
  - Escuro: fundo `#151413`, texto `#ece8e1`, secundário `#9a958c`, linhas `#2c2a27`, acento `#e07a4f`.
  - Sem gradientes, sem sombras decorativas, raio de borda mínimo.
- **Tema padrão** (decisão minha): segue `prefers-color-scheme`; preferência salva no `localStorage` continua tendo prioridade.
- **Movimento**: nenhuma animação de entrada. Só transições curtas de hover/foco (cor, sublinhado) e o preview de projetos. Tudo respeita `prefers-reduced-motion`.

### Copy

- Reescrever pt-BR e en juntos: hero, sobre, footer. Remover chaves `label`/`subtitle` órfãs.
- Manter os textos de experiência/projetos já humanizados (PR #13), só ajustando onde o novo layout pedir uma linha de resumo.
- Números só com contexto e já verificados (ex.: "respostas até 75% mais rápidas na migração X").

### Código / limpeza

- Remover: `SkillsSection.*`, `ContactSection.*`, `useCountUp`, `services/emailService.js` e a dependência `@emailjs/browser`, `src/main.js` se estiver morto, `src/assets/react.svg`.
- `framer-motion`: remover se o preview de projetos for feito em CSS/JS simples (decisão do builder; preferência por remover).
- `react-icons`: manter só se sobrar uso real; preferência por setas tipográficas.
- Consolidar tokens: hoje há variáveis duplicadas entre `global.css` e `theme.css` — um lugar só.
- Atualizar `og-image`, `sitemap.xml` não muda; meta description revisada junto com a copy.

## Restrições

- Sem backend; deploy estático (gh-pages) continua.
- i18n e geração do CV não podem quebrar.
- Lighthouse acessibilidade ≥ 95; contraste AA em ambos os temas.
- `npm run build` e `npm run lint` passando.

## Decisões tomadas na revisão (minhas, para conferir)

- **Copy**: eu escrevo pt-BR e en (hero, sobre, resumos de experiência, descrições de uma linha dos projetos, footer); o Ulpio revisa no PR antes do merge. Implementação em duas etapas: layout com a copy atual adaptada, depois a copy nova.
- **Idiomas** (EN fluente, mandarim estudando): entram como linha "Idiomas" no `<dl>` de Ferramentas, usando as chaves `languages.*` existentes.
- **Tema**: corrigir `ThemeContext` para só gravar no `localStorage` quando o usuário clicar no toggle; sem escolha explícita, segue o sistema sempre.
- **Ferramentas**: categorias vêm de `cvData.skills`.
- **Âncora de contato**: o footer recebe `id="contact"` (mantém nav e `sitemap.xml`).

- **Números** (sem confirmação do Ulpio): saem 10+ projetos, 50k+ usuários e 3 países. Ficam só "5+ anos" e "até 75% mais rápido" (já presentes no resumo do CV, verificados no PR #13), sempre dentro do texto. Hero: "Brasil · disponível para oportunidades" (frase que o site já usa). Meta description e JSON-LD seguem a mesma regra.

## Decisão do Ulpio

- **Projetos lista só o que tem link**: Vergo (GitHub), OxeTech, Yes Technology, SonorIA (sonoria.com.br). Registartt e guIA aparecem só em Experiência. Projetos sem link ficam fora da lista, com o `demoLink: '#'` atual servindo de filtro.

## Deixado para o builder

- Mecânica exata do preview de imagem (posição, tamanho, atraso).
- Detalhes de breakpoints e escala tipográfica.
- Se projetos ganham ano (exige adicionar campo em `projects.js`).
- Estrutura de arquivos CSS (pode manter um CSS por seção).
