# Planejamento

- Status: aprovado

## Contexto e mÃ³dulo

`app.json` fixa `android.googleServicesFile` no arquivo raiz, enquanto `.gitignore` impede que o arquivo local seja enviado ao EAS. O build EAS pode fornecê-lo por uma variável de ambiente do tipo File.

## Plano de implementaÃ§Ã£o

1. Adicionar `app.config.js` para sobrescrever `android.googleServicesFile` com `GOOGLE_SERVICES_JSON`, mantendo o caminho de `app.json` como fallback local.
2. Manter regras de ignore para arquivos de credenciais e documentar o motivo no `.gitignore`.
3. Preservar `.env.example`, pois lista outras variáveis de desenvolvimento.

## ValidaÃ§Ã£o e riscos

Validar a resolução de configuração do Expo com e sem a variável, revisar `git check-ignore`, executar validação de configuração e conferir diff. Não ler conteúdo de arquivos de credenciais.
