# Entrada

- Run ID: 20261203-192152-add-modal-safe-area
- Criado em: 2026-12-03T19:21:53-03:00
- Status: concluido

## Tarefa recebida

Aplicar safe area aos modais de notificações e busca usando o provider existente no layout raiz.

## Objetivo e escopo

Aplicar os insets do sistema às telas dos modais de notificações e busca. Usar o SafeAreaProvider já existente no layout raiz.

## CritÃ©rios de aceite

- Cabeçalhos e conteúdo dos modais respeitam as bordas seguras superior e inferior.
- O layout da busca continua funcionando com o teclado.
- O SearchModalModel permanece sem lógica visual.
- TypeScript e diff whitespace são validados.

## RestriÃ§Ãµes, suposiÃ§Ãµes e fora do escopo

Não duplicar SafeAreaProvider no layout raiz nem alterar lógica de busca/notificações.
