# Saída

- Status final: concluído

## Entregas

API e app agora consomem a regra dinâmica `itbi-apartments-v2`. O seletor suporta a lista longa com rolagem. O ETL calcula guide counts e forecasts v2 com Ridge restaurado. No MySQL local foram gravados snapshot `id=4` (141 bairros, 2.256 linhas) e forecast `id=3` (99 previsões para 2026).

## Validações

88 testes ETL, teste Java `MarketTrendControllerTest`, `npm run typecheck`, `ruff check .`, `alembic heads`/`upgrade head`, `git diff --check` e consulta autenticada real da API passaram. O teste de migration MySQL isolado não foi executado porque `TEST_DATABASE_URL` não está configurada.

## Pendências e próximo passo

A previsão não existe para todos os bairros publicados: 42 têm histórico sem forecast nesta execução por insuficiência de amostra/histórico consecutivo. Imóveis antigos com `address.neighborhood` nulo também exigem preenchimento confiável para seleção automática por imóvel.
