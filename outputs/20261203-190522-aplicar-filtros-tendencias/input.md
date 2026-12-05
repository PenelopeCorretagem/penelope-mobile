# Entrada

- Run ID: 20261203-190522-aplicar-filtros-tendencias
- Criado em: 2026-12-03T19:05:22-03:00
- Status: aprovado

## Tarefa recebida

Adicionar ação explícita para aplicar bairro e período na tela de tendências e manter as opções abertas durante a seleção

## Objetivo e escopo

Permitir editar bairro e período sem fechar as opções nem atualizar os dados a cada toque; confirmar a mudança por botão explícito “Aplicar filtros”.

## Critérios de aceite

- Selecionar bairro/período mantém as opções abertas e não dispara carregamento imediato.
- O cabeçalho e gráficos continuam refletindo os filtros aplicados até confirmar.
- “Aplicar filtros” aplica o rascunho, atualiza os dados e fecha o painel.
- “Limpar filtros” limpa o rascunho sem aplicar até confirmação.
- `npm run typecheck` passa.

## Restrições, suposições e fora do escopo

Manter arquitetura MVVM, filtros disponíveis e API sem alteração. Fechar o painel sem aplicar descarta as alterações pendentes na próxima abertura. Branch atual: `feat/tendencies`.
