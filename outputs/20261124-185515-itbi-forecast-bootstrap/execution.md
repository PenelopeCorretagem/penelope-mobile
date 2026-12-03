# Execução

- Status: executado parcialmente; vertical slice implementado

## Alterações

- ETL Python: dependência scikit-learn, modelo Ridge walk-forward, métricas e
	baselines, migration Alembic `0013`, modelos ORM, serviço de treino/persistência
	e comando `calculate-itbi-forecast`.
- API Java: DTO de previsão, reader JDBC, endpoint autenticado de forecast,
	endpoint de explicação Gemini opcional e teste do provedor.
- Mobile: rotas, service autenticado, ViewModel e tela com dados observados,
	previsão, estados remotos e explicação Gemini; mocks removidos.
- Documentação atualizada nos READMEs da API/ETL e no fluxo ITBI.
- Preservados os documentos locais `apresentacao-transporte-educacao-seguranca.txt`
	e `roteiro-apresentacao-insignias.txt`, além dos demais diffs preexistentes.

## Comandos e resultados

- `uv run --project . --group dev pytest tests/unit/test_itbi_forecast.py tests/unit/test_evaluate_itbi_forecast.py tests/unit/test_models.py`: 9 passed.
- `uv run --project . --group dev pytest tests/unit --ignore=tests/unit/test_calculate_all.py`: 85 passed.
- `uv run --project . --group dev pytest tests/unit`: 86 passed, 1 failed. Falha fora do escopo: `test_cli_returns_failure_and_closes_both_engines` espera `cli.calculate_all`, símbolo ausente no estado atual da branch.
- `uv run --project . --group dev ruff check .`: passed.
- `uv lock --check`: passed.
- `uv run --project . alembic heads`: `0013 (head)`.
- `uv run --project . penelope-data calculate-itbi-forecast --help`: comando registrado.
- `mvn ... -Dtest=EducationBadgeEndpointIntegrationTest,MarketTrendControllerTest,GeminiMarketForecastExplainerTest test` com JDK 21: testes direcionados passaram (3 + 4 + 2).
- `mvn ... test` com JDK 21: 67 tests, 0 failures, 0 errors, 1 skipped.
- `npx tsc --noEmit --ignoreDeprecations 6.0`: passed.
- `npm run typecheck`: falha exclusivamente pelo TS5101 em `tsconfig.json` (`baseUrl` depreciado no TypeScript 6); o arquivo de configuração foi preservado.
- `uv run alembic current`: não executou porque `ETL_DB_USER` e `ETL_DB_PASSWORD` não estão configurados.
- `npm run web`: Expo Web iniciou em `http://localhost:3000`, bundle compilado.

## Desvios, falhas e bloqueios

- O escopo foi ampliado do primeiro incremento ETL para o vertical slice ETL/API/mobile.
- A aplicação da migration e execução do forecast no MySQL real ficaram pendentes
	porque `ETL_DB_USER` e `ETL_DB_PASSWORD` não estão configurados.
- A suíte Python completa tem uma falha fora do escopo em
	`test_cli_returns_failure_and_closes_both_engines`, que espera `cli.calculate_all`.
- O script `npm run typecheck` encontra TS5101 para `baseUrl` no TypeScript 6;
	o typecheck alternativo com `--ignoreDeprecations 6.0` passou e `tsconfig.json`
	foi preservado.
