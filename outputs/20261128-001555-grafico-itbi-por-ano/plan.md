# Planejamento

- Status: executado

## Contexto e módulo

O módulo `trend-analysis` já consome `itbi_neighborhood_year`. `sample_count`
conta apenas apartamentos elegíveis após triagem, por isso não é total de guias.
O campo adicional será calculado pela ETL e entregue pela mesma API de série.

## Plano de implementação

1. Acrescentar contagem anual de guias no cálculo de snapshots ITBI, testes e
	migration aditiva nullable para preservar registros antigos.
2. Expor o campo nullable no DTO e reader Spring; testar o contrato.
3. Derivar a série no Model/ViewModel e mostrar barras no layout existente,
	com traduções pt/en e estado de indisponibilidade.
4. Após testes, aplicar a migration e recalcular o snapshot analítico local se
	o ambiente estiver disponível, sem modificar o catálogo.

## Validação e riscos

- Testes de contagem, filtros e anos incompletos na ETL; testes MVC para a API.
- Typecheck do mobile, revisão MVVM e verificação responsiva quando possível.
- A contagem representa guias aceitas, não necessariamente vendas únicas.
- Dados antigos ficarão nulos até recalcular o snapshot; não inventar zeros.
