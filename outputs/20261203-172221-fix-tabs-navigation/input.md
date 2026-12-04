# Entrada

- Run ID: 20261203-172221-fix-tabs-navigation
- Status: planejado

## Tarefa recebida

Corrigir o erro `Cannot read property 'emit' of undefined` no tab bar customizado.

## Objetivo e escopo

Atualizar o tab bar para a API de tabs fornecida pela versão instalada do Expo Router. Preservar a navegação entre abas, o envio de `propertyId` para análise de tendências e o retorno ao topo ao pressionar a aba ativa.

## Critérios de aceite

- O tab bar usa os props tipados entregues pelo Expo Router instalado.
- Não acessa `navigation.emit` ausente nos props.
- Mantém eventos `tabPress`, a navegação por aba e a navegação para análise com parâmetro.
- `npm run typecheck` passa.

## Restrições, suposições e fora do escopo

Não alterar a organização/quantidade de abas nem outros fluxos. O pacote instalado é Expo Router 58.0.33, apesar de `AGENTS.md` mencionar SDK 54; usar os tipos locais instalados para essa correção.
