# Entrada

- Run ID: 20261203-185139-guias-itbi-desde-2018
- Criado em: 2026-12-03T18:51:39-03:00
- Status: aprovado

## Tarefa recebida

Exibir o gráfico anual de guias ITBI somente a partir de 2018, sem alterar o histórico de preços

## Objetivo e escopo

Exibir no gráfico de guias de ITBI apenas anos a partir de 2018, mantendo o gráfico de preços e os dados históricos da API inalterados.

## Critérios de aceite

- `deriveGuidePoints` nunca retorna anos anteriores a 2018.
- O filtro “histórico completo” mantém todos os anos disponíveis a partir de 2018.
- O filtro “últimos 5 anos” continua aplicado, sem incluir anos anteriores a 2018.
- `npm run typecheck` passa.

## Restrições, suposições e fora do escopo

Alterar somente o recorte visual do gráfico de guias no mobile. Não apagar nem recalcular dados da API, não alterar o gráfico de preços e não mudar outros filtros. Branch atual: `feat/tendencies`.
