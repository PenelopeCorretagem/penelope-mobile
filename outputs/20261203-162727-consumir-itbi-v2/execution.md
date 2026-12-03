# Execução

- Status: concluído

## Alterações

ETL: restaurados o Ridge `itbi-ridge-panel-v1`, migrations 0013/0014, modelos ORM, contagem `guide_count`, serviço de avaliação e comando CLI de forecast; padrão de série e previsão v2.

API: `JdbcMarketTrendReader` agora seleciona `itbi-apartments-v2`; teste usa fixtures v2 e um bairro adicional.

Mobile: o filtro de bairro recebe a lista dinâmica da API e agora usa `ScrollView` com altura máxima para navegar listas longas.

Dados locais: snapshot v2 `id=4` e forecast v2 `id=3` persistidos, mantendo snapshots anteriores.

## Comandos e resultados

`uv lock`: adicionou scikit-learn e dependências do Ridge.
- ETL `pytest tests/unit`: 88 passaram.
- ETL `ruff check .`: aprovado.
- `alembic heads`: `0014` (head único); `alembic upgrade head`: concluído, schema local já estava em 0014.
- Teste Java `MarketTrendControllerTest`: aprovado.
- Mobile `npm run typecheck`: aprovado.
- `git diff --check` nos três repositórios: aprovado.
- Verificação autenticada da API: snapshot v2, 141 bairros, série de Santana com guideCount 2025 e forecast 2026 disponível.
- Snapshot v2: 2.256 linhas bairro-ano e 614 comparações; previsão em 99 bairros, de 141 publicados.

## Desvios, falhas e bloqueios

O teste de migrações MySQL que faz downgrade não foi executado porque `TEST_DATABASE_URL` não está configurada; não foi usado o banco de aplicação como alvo de teste destrutivo. A primeira chamada a Alembic sem ETL `.env` falhou por falta de credenciais ETL; repetida com credenciais locais carregadas apenas em memória, sem gravá-las em arquivo ou saída.
