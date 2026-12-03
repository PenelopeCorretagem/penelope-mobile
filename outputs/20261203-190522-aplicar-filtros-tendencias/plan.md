# Planejamento

- Status: aprovado

## Contexto e módulo

ViewModel aplicava o filtro imediatamente ao selecionar uma opção e recolhia a lista de opções. A View já dispõe da tradução `common.applyFilters` em português e inglês.

## Plano de implementação

Separar valores aplicados e rascunhados no ViewModel; iniciar rascunho ao abrir painel; manter subopções abertas na seleção; limpar apenas o rascunho; aplicar rascunho e fechar somente no botão de confirmação. A View usa valores rascunhados dentro do painel e valores aplicados no cabeçalho.

## Validação e riscos

Executar `npm run typecheck` e validar os estados de abrir, editar, limpar, aplicar e fechar. Risco: resposta assíncrona de resolução de bairro do imóvel não deve sobrescrever edição em andamento; a ViewModel protege o rascunho já tocado pelo usuário.
