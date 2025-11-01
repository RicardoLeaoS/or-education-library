# OR-Edu Library – Landing Page

Landing page em Next.js 14/Tailwind que apresenta a biblioteca open source de Pesquisa Operacional e canaliza visitantes para ofertas premium.

## Pré-requisitos
- Node.js 20.x (recomendado: instalar via `fnm` ou `nvm`)
- pnpm ≥ 9 (`corepack enable` ativa a versão declarada)
- Conta Supabase (para armazenar leads) ou substituto equivalente
- Opcional: URL de webhook (Slack, email, etc.) para notificações de novos leads

## Variáveis de Ambiente
Crie `apps/landing/.env.local` com:

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SUPABASE_URL=<sua-url>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
LEAD_WEBHOOK_URL=<url opcional>
VERCEL_ANALYTICS_ID=<id opcional>
```

> Em produção (Vercel, Netlify, etc.) lembre de configurar as mesmas chaves no painel do provedor.

## Instalação
```
pnpm install
```

## Desenvolvimento Local
```
pnpm dev
```
- Servidor disponível em `http://localhost:3000`
- CTA principal deve levar à seção `#docs`; formulário premium em `#lead-form`

## Testes
- Unitários (Jest + Testing Library): `pnpm test`
- E2E (Playwright): `pnpm test:e2e`

> Rodar `pnpm dev` em uma aba e, em outra, `pnpm test:e2e` para evitar problemas de porta.

## Qualidade e Auditorias
- Lint: `pnpm lint`
- Lighthouse (gera relatório em `apps/landing/.lighthouse/`): `pnpm lighthouse -- <url>`
- Web Vitals (exibe relatório armazenado): `pnpm vitals:report`

## Estrutura Relevante
```
apps/landing/
  app/
    (marketing)/page.tsx    # Página principal
    api/leads/route.ts      # Endpoint para leads
  components/               # Hero, seções, formulário, etc.
  lib/                      # Copy, analytics, validators, SEO
  styles/                   # Tokens + globals
  tests/                    # Jest + Playwright
packages/config/            # Tailwind e ESLint compartilhados
specs/001-landing-or-premium/ # Documentos Spec/Plan/Tasks
```

## Deploy
1. Execute `pnpm build` e corrija warnings.
2. Suba para Vercel (ou similar) apontando para `apps/landing`.
3. Ative Vercel Analytics para usar tracking out-of-the-box.
4. Configure Supabase table `leads` com colunas utilizadas em `route.ts`.
5. Após deploy, valide `pnpm lighthouse --url=https://<sua-url>` e atualize `docs/landing/audits/lighthouse.md` com métricas reais.
