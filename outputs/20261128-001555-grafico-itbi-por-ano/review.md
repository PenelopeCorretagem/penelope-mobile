# Revisão

- Status: concluído
- Veredito: aprovado com falha preexistente fora do escopo

## Achados

- A série antiga permanece `null` na nova coluna e não é apresentada como zero.
- Períodos incompletos não expõem uma contagem como se fossem completos.
- A contagem é baseada no bairro informado e em guias aceitas, não em vendas
	únicas; isso está explícito no gráfico e na documentação.
- A suíte Python completa falha em `test_calculate_all` por símbolo ausente no
	CLI, condição já observada antes desta alteração.

## Checklist e validações

- Model contém transformação pura; ViewModel seleciona dados e View renderiza;
	comunicação permanece no service existente e nenhuma rota foi adicionada.
- Filtro de bairro evita exibir a série do bairro anterior durante carregamento.
- Valores nulos, zero, período de cinco anos e layout desktop/mobile verificados.
- Testes ETL focados, integração MySQL isolada, testes MVC, typecheck e Ruff dos
	arquivos alterados passaram. API temporária conferida contra dados reais.
