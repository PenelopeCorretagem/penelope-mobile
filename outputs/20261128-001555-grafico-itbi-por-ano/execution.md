# Execução

- Status: concluído

## Alterações

- ETL: contagem anual de guias aceitas por bairro e ano da transação, migration
	aditiva `0014`, modelo ORM, exportação CSV e testes unitários/integração.
- API: inclusão do campo nullable `guideCount` na série histórica e teste MVC.
- Mobile: transformação da série, gráfico de barras com labels acessíveis,
	prevenção de dados de bairro anterior e traduções português/inglês.
- Documentação da ETL e da API descreve a diferença entre guias e vendas únicas.
- No banco analítico local `penelope_etl`, migration `0014` aplicada e novo
	snapshot histórico `id=2` calculado; snapshots e catálogo anteriores preservados.

## Comandos e resultados

- Testes unitários focados ETL: 18 passaram; Ruff nos arquivos alterados passou.
- Teste de integração ITBI em esquema MySQL temporário isolado: 1 passou; o
	esquema temporário criado apenas para o teste foi removido.
- `alembic heads`: `0014`; migration local aplicada com sucesso.
- Série real: 32 linhas anuais; Tatuapé em 2025 tem 1.282 guias aceitas e 447
	registros na amostra de preço. API temporária retornou esses valores em HTTP 200.
- `MarketTrendControllerTest`: 4 testes passaram; `npm run typecheck`: passou.
- Teste das transformações Node: histórico completo, últimos cinco anos, zero e
	valor indisponível passaram.
- Playwright isolado com respostas de teste nas larguras 390 e 1440: barra de
	2025, legenda e ausência de overflow horizontal da página conferidas; filtro
	de cinco anos e distinção entre zero e indisponível conferidos.
- `git diff --check` nos três projetos: passou.
- Suíte unitária completa da ETL: 88 passaram e 1 falhou por `cli.calculate_all`
	ausente, falha preexistente e fora desta tarefa.

## Desvios, falhas e bloqueios

- A API do usuário no IntelliJ precisa ser reiniciada para carregar o novo DTO
	e a leitura de `guideCount`; a API temporária foi utilizada para validação.
- A contagem representa guias aceitas, inclusive possíveis transmissões parciais,
	outras naturezas e repetições; não é uma contagem de vendas únicas.
- A suíte Python completa mantém a falha independente de `calculate_all`.
