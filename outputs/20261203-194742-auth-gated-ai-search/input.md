# Entrada

- Run ID: 20261203-194742-auth-gated-ai-search
- Criado em: 2026-12-03T19:47:42-03:00
- Status: concluido

## Tarefa recebida

Restringir a interpretação de busca por IA a usuários autenticados no backend e enviar o token no app.

## Objetivo e escopo

Restringir a interpretação de pesquisa por IA a usuários autenticados. O app deve usar o token salvo e informar quando o usuário precisa entrar na conta.

## CritÃ©rios de aceite

- Requisições anônimas à interpretação recebem acesso negado.
- Requisições do app usam o cliente autenticado, enviando Bearer token.
- O app mostra mensagem localizada de login quando recebe 401/403.
- Documentação reflete o requisito.

## RestriÃ§Ãµes, suposiÃ§Ãµes e fora do escopo

Manter a busca comum sem IA disponível. Não alterar autenticação de outros endpoints.
