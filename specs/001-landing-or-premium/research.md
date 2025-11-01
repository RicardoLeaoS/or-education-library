# Research – Landing Page OR Education Library

## Decision 1: Paleta e tokens de estilo
- **Decision**: Usar Azul primário `#1E40AF`, Verde ação `#059669`, Cinza neutro `#111827/#6B7280`, Gradiente hero `from-[#1E3A8A] to-[#0EA5E9]`, tokens de espaçamento base 4 px.  
- **Rationale**: Mantém tom técnico/educacional, atende contraste AA com texto branco/azul escuro e segue orientação do brief.  
- **Alternatives considered**:  
  - Azul mais claro (`#2563EB`): contraste insuficiente com texto branco para botões primários.  
  - Paleta monocromática cinza: não comunica energia educacional/premium.

## Decision 2: Biblioteca Magic UI + Framer Motion
- **Decision**: Adotar componentes Magic UI (Hero Highlight, Bento Grid, Stat Blocks) com animações Framer Motion usando `LazyMotion` (feature bundle) e triggers `whileInView`.  
- **Rationale**: Magic UI já fornece patterns com Tailwind + Motion, reduzindo tempo de montagem e mantendo acessibilidade (usa elementos semânticos). `LazyMotion` minimiza custo de bundle inicial.  
- **Alternatives considered**:  
  - Radix UI + componentes próprios: maior esforço de estilização para atingir mesma estética.  
  - Framer Motion direto sem Magic UI: perderíamos consistência visual e tokens prontos.

## Decision 3: Analytics & métricas de conversão
- **Decision**: Implementar coleta de eventos via `@vercel/analytics/react` complementado por `window.gtag` opcional, registrando eventos `cta_doc_click`, `cta_github_click`, `cta_premium_lead`, `cta_install_copy`.  
- **Rationale**: Vercel Analytics exige zero configuração adicional na hospedagem e é compatível com Next.js 14; permite monitorar Core Web Vitals e eventos customizados.  
- **Alternatives considered**:  
  - Plausible: requer script externo adicional e plano pago para metas avançadas.  
  - Google Tag Manager completo: aumenta tempo de carregamento inicial e complexidade de governança.

## Decision 4: Armazenamento de leads
- **Decision**: Implementar `POST /api/leads` em route handler Next.js salvando dados em serviço externo (Supabase table `leads`) e enviando notificação via webhook (p.ex. Slack/email). Consentimento booleano obrigatório antes de envio.  
- **Rationale**: Mantém dados dentro do ecossistema controlado, permite compliance LGPD e histórico centralizado. Next route executa no edge/back-end sem infraestrutura adicional.  
- **Alternatives considered**:  
  - Formulário externo (Typeform/HubSpot): compromete branding consistente e aumenta custo.  
  - Envio apenas por email (mailto): não garante persistência nem rastreabilidade.

## Decision 5: Guia de copy e tom de voz
- **Decision**: Estruturar copy em `lib/copy.ts` com objetos por seção (`hero`, `audiences`, `problems`, `resources`, `premium`, `testimonials`, `faq`, `footer`), permitindo variações curtas/longas e traduções futuras.  
- **Rationale**: Facilita manutenção de linguagem técnica-acessível e A/B testing, evita strings soltas nos componentes.  
- **Alternatives considered**:  
  - Hardcode em JSX: difícil revisão linguística e internacionalização.  
  - CMS externo: overhead inicial sem necessidade para MVP.

## Decision 6: Monitoramento Core Web Vitals
- **Decision**: Usar `next/script` com `web-vitals` e enviar métricas para endpoint `/api/vitals` (log em Supabase) mais relatórios Lighthouse automatizados em pipeline.  
- **Rationale**: Necessário para validar SC-003; integração simples e leve.  
- **Alternatives considered**:  
  - Apenas Lighthouse manual: não captura métricas reais pós-lançamento.  
  - Vendor dedicado (Calibre): custo extra para MVP.
