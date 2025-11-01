# Tasks: Landing Page OR Education Library

**Input**: Design documents from `/specs/001-landing-or-premium/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Task can run in parallel (different files, no blocking dependency)
- **[Story]**: Maps to user story label (US1, US2, US3)
- Every task references the primary file path it touches

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Inicializar monorepo Next.js e ferramentas básicas

- [X] T001 Inicializar esqueleto Next.js App Router em `apps/landing` (gera `apps/landing/package.json` e diretórios padrão)
- [X] T002 Registrar `apps/landing` no `pnpm-workspace.yaml` e scripts raiz em `package.json`
- [X] T003 Instalar Tailwind, Magic UI, Framer Motion, Lucide, next-seo e Vercel Analytics em `apps/landing/package.json`
- [X] T004 Configurar Tailwind/PostCSS compartilhados em `packages/config/tailwind.config.ts` e `apps/landing/postcss.config.js`
- [X] T005 Configurar ESLint, Jest e Playwright com presets em `packages/config/eslint-config-custom` e `apps/landing/jest.config.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Infraestrutura comum a todas as histórias

- [X] T006 Criar tokens de cor, tipografia e espaçamento em `apps/landing/styles/tokens.css`
- [X] T007 Estender o tema Tailwind para usar tokens em `packages/config/tailwind.config.ts`
- [X] T008 Definir estilos globais e import de fontes em `apps/landing/styles/globals.css`
- [X] T009 Construir layout raiz com fontes, SEO base e providers em `apps/landing/app/layout.tsx`
- [X] T010 Estruturar módulo de copy por seção em `apps/landing/lib/copy.ts`
- [X] T011 Implementar utilitário de analytics/web vitals em `apps/landing/lib/analytics.ts`
- [X] T012 Definir esquemas Zod compartilhados (leadSubmissionSchema, eventSchema) em `apps/landing/lib/validators.ts`

---

## Phase 3: User Story 1 – Explorar o acervo aberto (Priority: P1) 🎯 MVP

**Goal**: Visitantes entendem a proposta de valor e acessam o repositório open source imediatamente

**Independent Test**: Playwright smoke confirma CTA “Ver Documentação” visível sem rolagem e navegação correta para o repositório

- [X] T013 [US1] Preencher copy de hero, audiências e recursos gratuitos em `apps/landing/lib/copy.ts`
- [X] T014 [P] [US1] Implementar `HeroSection` com CTA “Ver Documentação” e botão GitHub em `apps/landing/components/hero/HeroSection.tsx`
- [X] T015 [P] [US1] Implementar grade de audiências (`AudienceGrid`) com ícones e microcopy em `apps/landing/components/sections/AudienceGrid.tsx`
- [X] T016 [P] [US1] Implementar seção “Problemas Implementados” em `apps/landing/components/sections/ProblemsShowcase.tsx`
- [X] T017 [P] [US1] Implementar seção “Recursos Gratuitos” em `apps/landing/components/sections/ResourceHighlights.tsx`
- [X] T018 [P] [US1] Implementar seção “Como Funciona” com snippet Python em `apps/landing/components/sections/HowItWorks.tsx`
- [X] T019 [US1] Montar página marketing combinando seções P1 em `apps/landing/app/(marketing)/page.tsx`
- [X] T020 [US1] Instrumentar eventos `cta_doc_click` e `cta_github_click` via `apps/landing/lib/analytics.ts` e `HeroSection`
- [X] T021 [US1] Criar smoke test Playwright garantindo CTA e headings acessíveis em `apps/landing/tests/us1.hero.spec.ts`

---

## Phase 4: User Story 2 – Considerar ofertas premium (Priority: P2)

**Goal**: Apresentar ofertas premium e direcionar visitantes para contato/checkout

**Independent Test**: Teste de componente verifica cards premium com benefícios e CTA levando a formulário ou link definido

- [X] T022 [US2] Adicionar dados de planos premium (gratuito, course edition) em `apps/landing/lib/copy.ts`
- [X] T023 [P] [US2] Construir `PremiumPlans`/`PlanCard` com preços e benefícios em `apps/landing/components/sections/PremiumPlans.tsx`
- [X] T024 [US2] Instrumentar eventos `cta_premium_lead` e destinos de CTA em `PremiumPlans.tsx`
- [X] T025 [US2] Renderizar seção premium na página principal em `apps/landing/app/(marketing)/page.tsx`
- [X] T026 [US2] Adicionar testes de renderização e conteúdo para planos em `apps/landing/tests/premium-section.test.tsx`

---

## Phase 5: User Story 3 – Capturar leads e confiança (Priority: P3)

**Goal**: Coletar leads institucionais, exibir prova social e FAQ acessível com feedback claro

**Independent Test**: Playwright/E2E valida fluxo do formulário (erro e sucesso), navegação por teclado e exibição de depoimentos

- [X] T027 [US3] Acrescentar depoimentos, FAQ e copy do formulário em `apps/landing/lib/copy.ts`
- [X] T028 [P] [US3] Implementar `Testimonials` com citações e logos em `apps/landing/components/sections/Testimonials.tsx`
- [X] T029 [P] [US3] Implementar FAQ acessível + JSON-LD em `apps/landing/components/sections/FAQAccordion.tsx`
- [X] T030 [US3] Implementar `POST /api/leads` persistindo no Supabase e notificando webhook em `apps/landing/app/api/leads/route.ts`
- [X] T031 [P] [US3] Construir `LeadForm` com validação Zod e estados de erro/sucesso em `apps/landing/components/sections/LeadForm.tsx`
- [X] T032 [US3] Garantir mensagens acessíveis/aria-live no `LeadForm.tsx`
- [X] T033 [US3] Inserir seção de captura (formulário + CTAs premium) na página em `apps/landing/app/(marketing)/page.tsx`
- [X] T034 [US3] Implementar footer com contatos, políticas e consentimento em `apps/landing/components/sections/SiteFooter.tsx`
- [X] T035 [US3] Adicionar testes unitários de validação do formulário em `apps/landing/tests/lead-form.test.tsx`
- [X] T036 [US3] Criar cenário Playwright cobrindo teclado, erro e sucesso em `apps/landing/tests/us3.lead-form.spec.ts`

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Refino final, SEO e verificações globais

- [X] T037 Criar configuração SEO/OpenGraph em `apps/landing/lib/seo.ts` e aplicar na página/layout
- [X] T038 Executar auditoria Lighthouse/Core Web Vitals e registrar resultados em `docs/landing/audits/lighthouse.md`
- [X] T039 Atualizar instruções de execução e deploy em `specs/001-landing-or-premium/quickstart.md`

---

## Dependencies & Execution Order

- **Phase 1 → Phase 2 → User Stories → Polish** (sequencial).  
- User stories dependem da conclusão da Phase 2.  
- US2 e US3 podem iniciar após US1 somente se copy/estrutura compartilhada estiver em `lib/copy.ts` e `page.tsx`.  
- Implementação do endpoint `/api/leads` (T030) depende dos validadores criados em T012.

**User Story Dependencies**
- US1 não depende das demais histórias.  
- US2 depende da infraestrutura copy/layout pronta (T010, T019).  
- US3 depende da infraestrutura copy/validators/layout e dos eventos analíticos base (T010–T012, T020).

---

## Parallel Opportunities

- T003, T004 e T005 podem rodar em paralelo após T001/T002.  
- T014–T018 são componentes independentes e podem ser divididos entre devs após copy (T013).  
- T023 e T026 podem acontecer em paralelo enquanto T024/T025 finalizam integrações.  
- Em US3, T028, T029 e T031 podem ser paralelos após dados prontos (T027); T030 deve preceder T031/T032.  
- Playwright/Jest tasks (T021, T026, T035, T036) podem ser executadas em paralelo após respectivos componentes.

---

## Implementation Strategy

1. **MVP**: Concluir Phases 1–2 e US1 → publicar landing mínima com CTA para acervo.  
2. **Incremento 2**: Acrescentar US2 → destacar planos premium mantendo MVP funcional.  
3. **Incremento 3**: Entregar US3 → habilitar captura de leads, depoimentos e FAQ.  
4. **Hardening**: Executar Phase 6 → SEO, auditoria Core Web Vitals e documentação final.

Entregue cada história de forma independente, executando smoke tests (T021, T026, T036) antes de avançar para a próxima priorização.
