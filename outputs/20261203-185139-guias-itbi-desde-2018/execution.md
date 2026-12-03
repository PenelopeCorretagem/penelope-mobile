# Execução

- Status: concluído

## Alterações

`src/modules/trend-analysis/pages/TrendAnalysis/TrendAnalysisModel.ts`: `deriveGuidePoints` agora exclui anos anteriores a 2018 e mantém o filtro de período atual.

## Comandos e resultados

- `npm run typecheck`: aprovado.
- Teste runtime de `deriveGuidePoints`: `all-history` retorna 2018–2025; `last-5-years` retorna 2021–2025; contagens `null` e `0` são preservadas.

## Desvios, falhas e bloqueios

O terminal não encontrou `npm`/`node` no PATH inicial; a validação foi executada com o caminho local do Node/Homebrew. Sem bloqueios funcionais.
