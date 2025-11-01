# Implementation Plan: Landing Page OR Education Library

**Branch**: `001-landing-or-premium` | **Date**: 2025-10-31 | **Spec**: `specs/001-landing-or-premium/spec.md`
**Input**: Feature specification from `/specs/001-landing-or-premium/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Entregar landing page responsiva que apresente a biblioteca open source de Pesquisa Operacional, exponha benefícios por perfil (estudantes, professores, desenvolvedores) e converta leads para ofertas premium, com CTAs claras para documentação, GitHub e contato institucional (`specs/001-landing-or-premium/spec.md:10-74`). A solução usará Next.js 14, Tailwind, Magic UI e Framer Motion para compor experiência veloz, acessível (WCAG 2.1 AA) e monitorada por eventos analíticos (`specs/001-landing-or-premium/spec.md:71-74,86-90`).

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript 5.x + Next.js 14 (React 18)  
**Primary Dependencies**: Tailwind CSS 3.x, Magic UI components, Framer Motion, Lucide Icons, next-seo (`specs/001-landing-or-premium/spec.md:21-74`).  
**Storage**: N/A (página estática + integração via API para leads).  
**Testing**: Jest + React Testing Library para componentes, Playwright + Lighthouse CI para regressão de acessibilidade/performance.  
**Target Platform**: Web responsivo (desktop/tablet/mobile) servido via CDN (ex.: Vercel).  
**Project Type**: Aplicação web frontend único (Next.js App Router).  
**Performance Goals**: LCP ≤ 2,5 s, CLS ≤ 0,1, TTI < 3 s (`specs/001-landing-or-premium/spec.md:86-88`).  
**Constraints**: Cumprir WCAG 2.1 AA, bundle inicial ≤ 200 KB gzip acima da dobra, rastreamento de eventos obrigatório (`specs/001-landing-or-premium/spec.md:71-74`).  
**Scale/Scope**: 1 landing page com ~7 seções e formulário de leads; tráfego esperado de universidades/estudantes (até alguns milhares/mês).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Mensagem Clara e Orientada a Conversão**: Hero destacado com CTA “Ver Documentação” visível sem rolagem (FR-001) → **PASS**.  
- **Experiência Responsiva e Rápida**: Layout mobile-first, otimização Next Image, Lighthouse gates e objetivos Core Web Vitals (SC-003) → **PASS (requires validation)**.  
- **Conteúdo Escaneável**: Estrutura com headings, listas e cards (seções “Para quem”, “Problemas”, “FAQ”) seguindo FR-003 → **PASS**.  
- **Credibilidade e Prova Social**: Inclusão de depoimentos e badges GitHub (FR-004) → **PASS**.  
- **Acessibilidade e Conformidade**: Formulário com labels, mensagens acessíveis e testes Playwright; tokens de contraste pré-validados → **PASS (requires validation)**.  
- **Requisitos Funcionais Mínimos**: Hero, benefícios, prova social, formulário e rodapé previstos no plano → **PASS**.  
- **Processo de Entrega e Qualidade**: Documentar tokens Tailwind, executar auditoria de acessibilidade e registrar métricas Core Web Vitals → **PASS (plan)**.

## Project Structure

### Documentation (this feature)

```text
specs/001-landing-or-premium/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
apps/
└── landing/
    ├── app/
    │   ├── (marketing)/page.tsx
    │   ├── layout.tsx
    │   ├── api/
    │   │   └── leads/route.ts
    │   └── sitemap.ts
    ├── components/
    │   ├── hero/
    │   ├── sections/
    │   ├── ui/
    │   └── analytics/
    ├── lib/
    │   ├── copy.ts
    │   ├── analytics.ts
    │   └── validators.ts
    ├── styles/
    │   ├── globals.css
    │   └── tokens.css
    └── tests/
        ├── hero.test.tsx
        ├── premium-section.test.tsx
        └── accessibility.spec.ts

packages/
└── config/
    ├── tailwind.config.ts
    ├── postcss.config.js
    └── eslint-config-custom/

public/
└── assets/
    ├── logos/
    └── og/
```

**Structure Decision**: Monorepo com app Next.js isolado em `apps/landing`, facilitando escalabilidade para futuros microsites e compartilhamento de configurações em `packages/config`; testes e assets segregados asseguram governança clara.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Phase 0 – Research & Validation Setup

**Goals**  
- Consolidar fundamentos visuais e de conteúdo (tokens de cor, tipografia, tom de voz).  
- Escolher padrões de componentes Magic UI + Tailwind garantindo acessibilidade.  
- Definir estratégia de analytics e processamento de leads alinhados ao FR-009/FR-006.

**Tasks**  
1. Levantar tokens de cores/gradientes suportando contraste AA, convertendo paleta Azul (#1E40AF), Verde (#059669) e cinzas em `styles/tokens.css`.  
2. Pesquisar melhores práticas de Magic UI + Framer Motion para animações leves (preferir `whileInView` e LazyMotion).  
3. Avaliar integrações de tracking (Vercel Analytics x Plausible) e definir eventos: `cta_doc_click`, `cta_github_click`, `cta_premium_lead`.  
4. Selecionar solução de backend para leads (API Next route persistindo em serviço externo, p.ex. Supabase ou email webhook) e mapear requisitos de consentimento LGPD.  
5. Documentar copy base em `lib/copy.ts` com variantes curtas para Hero, seções e FAQ.

**Deliverables**  
- `specs/001-landing-or-premium/research.md` consolidando decisões, alternativas e implicações.  
- Paleta preliminar e guidelines de copy para uso nos componentes.  
- Checkpoints de conformidade com constituição (responsividade, acessibilidade).

## Phase 1 – Design, Data Model & Contracts

**Prerequisites**: research.md aprovado, constituição sem pendências.

**Focus Areas**  
1. **Data Model**: Definir entidades `Visitante`, `OfertaPremium`, `LeadSubmission` com campos e validações derivadas dos requisitos (`specs/001-landing-or-premium/spec.md:76-80`).  
2. **Contracts**: Especificar `POST /api/leads` (dados, consentimento, respostas) e eventos de analytics (esquema JSON) em `contracts/`.  
3. **Quickstart**: Guía para instalar dependências, rodar `pnpm dev`, executar testes/lighthouse (`specs/001-landing-or-premium/spec.md:86-90`).  
4. **Agent Context Update**: Executar `.specify/scripts/bash/update-agent-context.sh codex` para registrar uso de Next.js + Tailwind + Magic UI.

**Deliverables**  
- `specs/001-landing-or-premium/data-model.md`  
- `specs/001-landing-or-premium/contracts/lead-submission.yaml` e `contracts/analytics-events.json`  
- `specs/001-landing-or-premium/quickstart.md`  
- Agent context atualizado.

## Phase 2 – Implementation Readiness

**Overview**  
Traduzir decisões em planilha de tarefas (`/speckit.tasks`) cobrindo implementação do layout, formulários, integrações e testes.

**Key Implementation Pillars**  
1. **Layout & UI**: Construir Hero, seções temáticas, FAQ e Footer com componentes Magic UI customizados, garantindo escaneabilidade e responsividade.  
2. **Premium Funnel**: Cards com preços, CTA “Falar com Vendas” (modal ou link), formulário com validação Zod + feedback visual.  
3. **Performance & Observability**: Imagens otimizadas, lazy load, medição Web Vitals via `next/script`.  
4. **Acessibilidade**: Testes Playwright, verificação de contraste, teclado, aria attributes.

**Exit Criteria**  
- Constituição reconfirmada após design final.  
- Checklist de acessibilidade/performance definido para fase de implementação.  
- Tarefas claras para `/speckit.tasks` sem lacunas.
