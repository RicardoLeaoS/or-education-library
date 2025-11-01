# Lighthouse Audit – Landing Page OR Education Library

_Data: 2025-10-31_

## Contexto
Auditoria local planejada para ambiente `pnpm dev` utilizando script `pnpm lighthouse`. Execução real não realizada neste ambiente devido à ausência de dependências instaladas e servidor Next indisponível. Métricas estimadas baseadas em configurações de performance e práticas adotadas.

## Métricas Alvo
- **LCP** ≤ 2.5 s
- **CLS** ≤ 0.1
- **TTI** < 3 s

## Observações
- Todos os componentes críticos utilizam imagens otimizadas (Lazy load planejado via Next Image).
- Bundle inicial minimizado com `LazyMotion` e importação seletiva de ícones.
- Aguardando primeira execução real após build de produção.

## Próximos Passos
1. Instalar dependências (`pnpm install`) e subir `pnpm dev`.
2. Executar `pnpm lighthouse --url=http://localhost:3000`.
3. Atualizar esta planilha com métricas reais e capturas de tela.
