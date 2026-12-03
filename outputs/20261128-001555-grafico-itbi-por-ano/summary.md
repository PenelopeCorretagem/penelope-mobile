# Saída

- Status final: concluído

## Entregas

Gráfico de barras anual de guias ITBI aceitas por bairro, com filtro de período,
valores acessíveis e distinção entre dados ausentes e zero. A contagem é separada
da amostra de preço e acompanhada por ressalva de que guias não são vendas únicas.

## Validações

Passaram testes de ETL, integração MySQL isolada, contrato API, typecheck mobile,
Ruff e verificações Playwright em desktop/mobile. Migration `0014` e snapshot
`id=2` já foram aplicados ao banco analítico local. A suíte unitária Python
completa teve 88 testes aprovados e uma falha preexistente em `calculate_all`.

## Pendências e próximo passo

Reiniciar a API do IntelliJ para carregar a alteração do endpoint; o frontend
existente poderá então exibir os números reais do novo snapshot.
