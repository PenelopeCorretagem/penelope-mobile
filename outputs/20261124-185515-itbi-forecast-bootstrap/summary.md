# Saída

- Status final: parcial

## Entregas

Implementado o vertical slice experimental de previsão ITBI: treino Ridge e
backtest temporal na ETL, persistência versionada, leitura pela API, explicação
Gemini opcional e consumo na tela de tendências mobile.

## Validações

85 testes unitários Python relevantes passaram, Ruff e `uv lock --check`
passaram, Alembic aponta `0013` como head, 67 testes Java passaram sem falhas
(um skip), e o typecheck mobile passou com a supressão temporária de depreciação
do TypeScript 6.

## Pendências e próximo passo

- A previsão e migration não foram executadas no MySQL local por falta de
	`ETL_DB_USER` e `ETL_DB_PASSWORD`.
- A suíte Python completa inclui um teste fora do escopo que espera
	`cli.calculate_all`, ausente no estado atual da branch.
- `npm run typecheck` exige tratar a depreciação de `baseUrl` no tsconfig; foi
	preservado sem alteração.
- Próximo passo operacional: configurar acesso ao MySQL ETL, aplicar
	`uv run alembic upgrade head`, calcular a série e executar
	`uv run penelope-data calculate-itbi-forecast`; então conferir dados da API e
	tela com autenticação.
