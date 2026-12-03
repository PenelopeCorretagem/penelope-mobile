# Entrada

- Run ID: 20261203-190307-espacamento-barras-guias
- Criado em: 2026-12-03T19:03:07-03:00
- Status: recebido

## Tarefa recebida

Distribuir uniformemente as barras do gráfico anual de guias ITBI mantendo rolagem quando necessário

## Objetivo e escopo

Distribuir as colunas/barras do gráfico anual de guias de ITBI uniformemente pela largura disponível, mantendo rolagem horizontal quando todos os anos não couberem.

## Critérios de aceite

- Colunas têm largura estável e espaçamento uniforme no espaço do gráfico.
- Em telas estreitas, a lista mantém rolagem horizontal e não comprime/oculta os anos.
- Contagens, escala e gráfico de preços não mudam.
- `npm run typecheck` passa.

## Restrições, suposições e fora do escopo

Alteração somente de layout do gráfico de guias na View. Não mudar transformação, dados, API ou janela temporal. Branch atual: `feat/tendencies`.
