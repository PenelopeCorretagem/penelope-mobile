# Planejamento

- Status: aprovado

## Contexto e módulo

O painel externo é controlado por `filtersExpanded`; o dropdown interno, por `expandedFilter` no ViewModel. Seleções são rascunhadas e “Aplicar filtros” confirma e fecha o painel externo.

## Plano de implementação

Ao selecionar uma opção do filtro `neighborhood`, atualizar `draftNeighborhoodKey` e zerar `expandedFilter`. Não alterar `filtersExpanded` nem a ação de aplicar. O filtro de período mantém seu comportamento atual.

## Validação e riscos

Executar `npm run typecheck` e validar os outputs do workflow. Risco baixo: alteração localizada no estado do dropdown; o rascunho permanece até aplicar ou reabrir o painel.
