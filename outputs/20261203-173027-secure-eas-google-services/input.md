# Entrada

- Run ID: 20261203-173027-secure-eas-google-services
- Criado em: 2026-12-03T17:30:27-03:00
- Status: planejado

## Tarefa recebida

Resolver google-services.json ausente no EAS usando variável de ambiente do tipo File, sem versionar arquivos de credenciais.

## Objetivo e escopo

Fazer o build EAS obter `google-services.json` de forma segura, sem removê-lo do `.gitignore`. Manter `credentials.json` e credenciais locais fora do Git.

## CritÃ©rios de aceite

- O app usa o caminho fornecido por `GOOGLE_SERVICES_JSON` quando configurado.
- Sem a variável, a configuração local atual continua funcionando.
- Arquivos de credenciais permanecem ignorados pelo Git.
- Preservar `.env.example`, que documenta outras variáveis ainda usadas.

## RestriÃ§Ãµes, suposiÃ§Ãµes e fora do escopo

Não ler nem versionar o conteúdo de `credentials.json` ou `google-services.json`. A variável EAS deve ser configurada como arquivo no ambiente do perfil de build usado.
