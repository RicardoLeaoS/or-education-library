# Quickstart – Landing Page OR Education Library

## Pré-requisitos
- Node.js 20.x  
- pnpm ≥ 8 (usar `corepack enable`)  
- Conta Supabase (ou serviço equivalente) com tabela `leads` e webhook opcional  
- Variáveis de ambiente configuradas em `.env.local`

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://localhost:3000
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
LEAD_WEBHOOK_URL=...        # opcional: canal de notificação (Slack, email)
VERCEL_ANALYTICS_ID=...   # opcional
```

## Instalação
```bash
pnpm install
pnpm lint     # garante estilos e acessibilidade básica (eslint + a11y plugin)
```

## Desenvolvimento local
```bash
pnpm dev
```
- Acesse `http://localhost:3000`  
- Verifique se CTAs estão visíveis acima da dobra e animações carregam suavemente  
- Rodar testes unitários: `pnpm test`

## Testes de Acessibilidade e Performance
```bash
pnpm test:e2e           # Playwright smoke (teclado, foco, submissão de formulário)
pnpm lighthouse         # script customizado para SC-003 (LCP/CLS) via CLI
```
- Certifique-se de registrar métricas Core Web Vitals após cada build (`pnpm vitals:report`)

## Deploy
- `pnpm build` para gerar versão de produção  
- Deploy recomendado em Vercel (Next.js nativo). Configurar variáveis no dashboard (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `LEAD_WEBHOOK_URL`, `NEXT_PUBLIC_SITE_URL`).  
- Ativar Vercel Analytics e Supabase Edge Function para coletar leads/relatórios.  
- Pós-deploy: rodar `pnpm lighthouse --url=https://site-publico` e comparar com metas SC-003/SC-004.
