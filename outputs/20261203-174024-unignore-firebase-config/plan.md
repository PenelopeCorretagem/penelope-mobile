# Planejamento

- Status: aprovado

## Contexto e mÃ³dulo

O `.gitignore` exclui `google-services.json` e arquivos locais de assinatura. O usuário pediu para permitir que o arquivo Firebase seja versionável; credenciais privadas devem continuar excluídas.

## Plano de implementaÃ§Ã£o

Remover somente `/google-services.json` da lista de ignorados e ajustar o comentário para deixar claro que signing credentials permanecem locais. Não adicionar nem fazer stage de arquivos JSON.

## ValidaÃ§Ã£o e riscos

Usar `git check-ignore` para confirmar que somente `google-services.json` deixou de ser ignorado, manter `credentials.json` e `credentials/` ignorados e executar `git diff --check`.
