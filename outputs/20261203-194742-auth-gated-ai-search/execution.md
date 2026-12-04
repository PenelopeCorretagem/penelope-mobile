# ExecuÃ§Ã£o

- Status: concluido

## AlteraÃ§Ãµes

- Removido `/v1/property-search/**` da lista pública em `application.yml` e exigida autenticação explícita antes da lista `public-paths`.
- O app usa `authenticatedApiRequest`; erros 401/403 exibem mensagem de login em português e inglês.
- README atualizado com requisito de JWT e exemplo de chamada autenticada.
- Adicionado teste MVC de recusa de acesso anônimo.

## Comandos e resultados

- `mvn "-Dtest=PropertySearchAuthenticationTest,PropertySearchControllerTest,PropertySearchInterpretationServiceTest,GeminiPropertySearchProviderTest" test`: 12 testes passaram.
- JSON dos idiomas: válido.
- `git diff --check`: passou nos dois repositórios.
- `npm run typecheck`: falhou por erros de tipos já existentes em componentes diversos; não apontou erro nas alterações do serviço de pesquisa/ tratamento 401-403.

## Desvios, falhas e bloqueios

O projeto usa Spring Boot 4; o teste MVC requer o starter de testes web MVC separado, adicionado ao escopo de teste.
