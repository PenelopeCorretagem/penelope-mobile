# Planejamento

- Status: concluido

## Contexto e mÃ³dulo

`application.yml` permitia a rota publicamente, enquanto `application-dev.yml` já a omitia. O cliente chamava `apiRequest`, sem Bearer token. A política deve valer em todos os perfis e o usuário autenticado deve ter seu token enviado.

## Plano de implementaÃ§Ã£o

1. Remover a rota da lista pública e exigir autenticação explicitamente no `SecurityConfiguration`.
2. Trocar a chamada do app para `authenticatedApiRequest` e apresentar uma mensagem localizada ao receber 401/403.
3. Adicionar teste MVC para negar chamadas anônimas e atualizar a documentação da API.

## ValidaÃ§Ã£o e riscos

Executar o teste de segurança e os testes existentes de interpretação; validar JSON, diff e typecheck do app. O typecheck pode apontar erros preexistentes em outros componentes.
