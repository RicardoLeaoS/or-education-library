# Data Model – Landing Page OR Education Library

## Entity: Visitante
- **Purpose**: Representa o público que consome a landing (aluno, professor, desenvolvedor).  
- **Fields**:  
  - `persona` (`'student' | 'professor' | 'developer'`): usado para copy dinâmica e microinterações.  
  - `painPoints` (string[]): principais dores destacadas na copy (“dificuldade com Pyomo”, “falta de exemplos”).  
  - `preferredLanguage` (`'pt-BR' | 'en'`): base para futura internacionalização.  
- **Validation**: persona obrigatória; array de dores limitado a 3 itens para manter escaneabilidade.  
- **Relationships**: fornece contexto para CTA e destaques nas seções “Para quem é” e “Recursos gratuitos”.

## Entity: OfertaPremium
- **Purpose**: Modelar cada produto pago (e.g., “Course Edition”).  
- **Fields**:  
  - `slug` (string): identificador curto; usado em tracking (`premium_<slug>_click`).  
  - `title` (string)  
  - `price` (string): faixa ou valor; incluir símbolo de moeda quando aplicável.  
  - `description` (string[]): lista de benefícios (4 items máx).  
  - `ctaLabel` (string)  
  - `ctaHref` (string | null): link externo ou `#lead-form` para scroll.  
  - `supportLevel` (`'email' | 'dedicated' | 'community'`)  
- **Validation**: título <= 60 caracteres, lista de benefícios não vazia, `ctaHref` obrigatório se `supportLevel` ≠ `'community'`.  
- **Relationships**: exibida em seção “Planos para Instituições”; conecta-se a `LeadSubmission` via CTA.

## Entity: LeadSubmission
- **Purpose**: Representar formulário enviado por universidades ou interessados na oferta premium.  
- **Fields**:  
  - `fullName` (string, obrigatório)  
  - `email` (string, deve validar domínio institucional preferencialmente `.edu`/`.edu.br`, mas aceitar outros com mensagem informando preferências)  
  - `organization` (string, obrigatório)  
  - `interest` (`'course-edition' | 'custom-workshop' | 'partnership' | 'other'`)  
  - `notes` (string opcional, máx 500 caracteres)  
  - `consent` (boolean obrigatório)  
  - `source` (string: `utm` ou `direct`)  
  - `submittedAt` (Date ISO)  
- **Validation**: todos os campos obrigatórios exceto `notes`; `consent` deve ser true para submissão.  
- **Relationships**: persiste via `POST /api/leads`, dispara e-mail de confirmação para equipe e alimenta CRM futuro.

## Entity: AnalyticsEvent
- **Purpose**: Normalizar eventos de conversão e interação exigidos pelo FR-009.  
- **Fields**:  
  - `eventName` (`'cta_doc_click' | 'cta_github_click' | 'cta_premium_lead' | 'cta_install_copy'`)  
  - `timestamp` (Date)  
  - `persona` (opcional, string)  
  - `ctaVariant` (string, identifica estado A/B test)  
  - `metadata` (Record<string, string | number>)  
- **Validation**: `eventName` obrigatório; metadados não podem exceder 1 KB; `ctaVariant` limitado a formato `v1`, `v2`.  
- **Relationships**: Pode ser enviado ao endpoint `/api/analytics` (opcional) ou serviço externo; usado para dashboards.

## Entity: FAQItem
- **Purpose**: Estruturar perguntas frequentes referenciadas na seção FAQ.  
- **Fields**:  
  - `question` (string, <= 120 caracteres)  
  - `answer` (markdown seguro)  
  - `anchor` (string slug)  
- **Validation**: `answer` sanitizado; `anchor` único para deep linking.  
- **Relationships**: Reutilizado em microcomponentes (accordion, schema FAQ JSON-LD).
