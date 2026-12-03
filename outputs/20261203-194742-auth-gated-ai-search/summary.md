# SaÃ­da

- Status final: concluido

## Entregas

- Interpretação de busca por IA agora exige usuário autenticado no backend.
- App envia Bearer token e mostra orientação para entrar quando recebe 401/403.
- README documenta a exigência; teste verifica o bloqueio de chamadas anônimas.

## ValidaÃ§Ãµes

- 12 testes Maven direcionados passaram e os arquivos JSON de tradução são válidos.
- `npm run typecheck` segue falhando por erros existentes do app, sem novos erros atribuídos a esta mudança.

## PendÃªncias e prÃ³ximo passo

Após publicar a alteração da API, usuários autenticados podem usar a interpretação; usuários anônimos recebem acesso negado e orientação para entrar.
