# Planejamento

- Status: aprovado

## Contexto e módulo

View de `trend-analysis`: cada `guideColumn` já tem largura fixa de 62 px e o `ScrollView` é horizontal, mas o conteúdo não ocupa toda a largura em viewports amplas; os anos ficam agrupados à esquerda. O histórico de preços usa outro layout e deve permanecer intacto.

## Plano de implementação

Calcular largura mínima pelo número de anos e largura fixa da coluna; usar como largura do conteúdo do `ScrollView` a maior entre essa largura mínima e a largura interna disponível. Distribuir colunas com `space-between`, preservando overflow/rolagem em telas estreitas.

## Validação e riscos

Executar `npm run typecheck` e revisar que o `ScrollView` permaneça horizontal, as colunas mantenham dimensões estáveis e o gráfico de preços não seja alterado. Risco baixo e restrito à apresentação visual.
