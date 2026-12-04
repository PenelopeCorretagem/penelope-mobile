# Entrada

- Run ID: 20261203-174024-unignore-firebase-config
- Criado em: 2026-12-03T17:40:24-03:00
- Status: planejado

## Tarefa recebida

Remover google-services.json do gitignore sem versionar credenciais privadas de assinatura.

## Objetivo e escopo

Parar de ignorar `google-services.json` para que Git/EAS possam incluir a configuração Firebase do cliente, sem remover proteções para credenciais de assinatura.

## CritÃ©rios de aceite

- `google-services.json` na raiz deixa de ser ignorado.
- `credentials.json` e `credentials/` continuam ignorados.
- Nenhum arquivo de credencial é adicionado ou enviado ao Git nesta alteração.

## RestriÃ§Ãµes, suposiÃ§Ãµes e fora do escopo

Não versionar `credentials.json`, que pode conter material privado de assinatura. Não alterar nem excluir arquivos de configuração.
