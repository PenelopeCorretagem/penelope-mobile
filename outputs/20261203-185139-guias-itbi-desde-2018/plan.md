# Planejamento

- Status: aprovado

## Contexto e módulo

`trend-analysis` já separa `deriveGuidePoints` de `deriveTrendPoints`. A transformação de guias recebe a série completa do bairro e o filtro de período; o gráfico de preços usa `filterTrendYears` separadamente.

## Plano de implementação

Adicionar um limite inferior de 2018 em `deriveGuidePoints` e combiná-lo com o filtro de período existente. Não alterar a série, o endpoint, nem a derivação do gráfico de preços.

## Validação e riscos

Executar `npm run typecheck`, revisar que o corte esteja restrito a `deriveGuidePoints` e validar o registro do workflow. Risco baixo: a mudança só remove barras anteriores a 2018 na visualização.
