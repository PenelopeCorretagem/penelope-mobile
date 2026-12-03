# Entrada

- Run ID: 20261124-185515-itbi-forecast-bootstrap
- Criado em: 2026-11-24T18:55:15-03:00
- Branch atual: main (alinhada a origin/main)
- Status: executado

## Tarefa recebida

Implementar previsão acadêmica de tendências anuais do ITBI, começando pelo pipeline Python.

## Objetivo e escopo

Criar um modelo supervisionado que estime a variação nominal da mediana anual de
preço por m² no ano seguinte, por bairro. Neste primeiro incremento, implementar
modelo, backtest temporal, leitura do snapshot existente, persistência versionada
e comando CLI. API Spring, explicação Gemini e consumo mobile ficam para a fase
seguinte, após o contrato de previsão estar estável.

## Critérios de aceite

1. O modelo usa apenas observações disponíveis até o instante de cada previsão;
	nenhum ano-alvo de teste pode aparecer no treino daquele fold.
2. O backtest compara Ridge com variação zero e repetição da variação anterior,
	reportando MAE, RMSE e acerto direcional.
3. Dados anuais indisponíveis ou abaixo da amostra mínima não entram no treino,
	e histórico insuficiente resulta em erro explícito, não em previsão fabricada.
4. A execução persiste snapshot de origem, versão, parâmetros, métricas e uma
	previsão por bairro numa única transação, mantendo execuções anteriores.
5. Testes unitários verificam ausência de vazamento temporal, baselines, filtros
	de disponibilidade, previsão futura e persistência sem dependência do MySQL.
6. Suíte unitária Python, Ruff e grafo Alembic passam.

## Restrições, suposições e fora do escopo

- Série observada: `itbi_neighborhood_year`, regra `itbi-apartments-v1`.
- Alvo acadêmico: variação nominal ano a ano; não é retorno real nem lucro.
- A série começa com quatro bairros e poucos anos completos; desempenho fraco
	será reportado, não escondido.
- Usar modelo simples e reprodutível, com baseline e validação temporal.
- Não modificar nem apagar alterações locais preexistentes fora do escopo.
- Fora do primeiro incremento: endpoint Spring, explicação Gemini e interface
	mobile; executar previsão com o MySQL real depende das credenciais locais.
