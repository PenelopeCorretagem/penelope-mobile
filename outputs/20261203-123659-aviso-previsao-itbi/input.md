# Entrada

- Run ID: 20261203-123659-aviso-previsao-itbi
- Criado em: 2026-12-03T12:36:59-03:00
- Status: recebido

## Tarefa recebida

Remover identificacao do modelo do aviso no card de tendencias e esclarecer o comportamento do bairro selecionado

## Objetivo e escopo

Remover do card de previsão a identificação do modelo e deixar somente o aviso de que a estimativa nominal não garante valorização ou lucro. Esclarecer se o bairro das tendências acompanha o imóvel aberto.

## Critérios de aceite

- O card exibe somente o aviso localizado existente, em português e inglês.
- O app mobile passa no typecheck.
- A resposta explica com precisão se abrir outro imóvel altera o bairro selecionado.

## Restrições, suposições e fora do escopo

- Manter o seletor e o restante da tela inalterados.
- Não integrar o bairro do imóvel à aba de tendências: a pergunta sobre esse comportamento é tratada como esclarecimento, não como requisito de implementação.
- Branch atual: `development`; branch sugerida: manter `development`.
