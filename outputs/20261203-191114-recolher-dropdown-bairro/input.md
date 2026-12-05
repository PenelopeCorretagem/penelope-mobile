# Entrada

- Run ID: 20261203-191114-recolher-dropdown-bairro
- Criado em: 2026-12-03T19:11:14-03:00
- Status: aprovado

## Tarefa recebida

Recolher o dropdown de bairro após uma seleção, mantendo o painel de filtros e a ação aplicar visíveis

## Objetivo e escopo

Recolher o dropdown de bairro após escolher uma opção, deixando o controle compacto enquanto o painel de filtros e o botão “Aplicar filtros” permanecem visíveis.

## Critérios de aceite

- Selecionar bairro recolhe somente a lista de opções.
- O painel principal de filtros permanece aberto e mantém o botão “Aplicar filtros”.
- A seleção continua em rascunho até aplicar.
- `npm run typecheck` passa.

## Restrições, suposições e fora do escopo

Não recolher o painel completo nem alterar a aplicação imediata de filtros. Alteração restrita à interação do dropdown de bairro. Branch atual: `feat/tendencies`.
