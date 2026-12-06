# Execução

- Status: concluído

## Alterações

- Persistida a relação de múltiplos anúncios por notificação em `notificacao_anuncio`, com backfill da coluna legada `advertisement_id`.
- O job agrupa anúncios ativos compatíveis por usuário e cria uma notificação e um envio push por agrupamento.
- A deduplicação é individual por usuário/anúncio e consulta o histórico sem excluir notificações removidas da caixa de entrada.
- API e payload Expo incluem tipo, ID da notificação, IDs dos anúncios e quantidade, mantendo o campo singular legado.
- A caixa de entrada exibe a quantidade; o toque abre o detalhe de um anúncio ou o feed existente filtrado pelos IDs.
- O feed de agrupamentos consulta anúncios ativos sem restringir tipos, para não omitir o tipo `APARTAMENTO`, também aceito pelo backend.
- Preferências de categoria continuam controlando a criação; `pushEnabled` controla somente o push.

## Comandos e resultados

- `mvn -f C:\p\api\pom.xml -q test` — passou (suíte backend completa).
- `npm run typecheck` — falhou por erros de tipos já existentes em telas não relacionadas; nenhum erro foi reportado nos arquivos novos/alterados para o agrupamento.
- Validação standalone do app: `expo-web-home-responds` passou com HTTP 200; `typescript-typecheck` falhou pelos mesmos erros preexistentes.
- `git diff --check` — passou; Git exibiu apenas avisos de conversão LF/CRLF.
- Busca da configuração confirmou o cron `0 * * * * ?` nos padrões e no perfil `dev`.

## Desvios, falhas e bloqueios

- O app não possui script nem infraestrutura de testes frontend. Conforme a opção escolhida, não foram adicionadas dependências de teste nem gravação Playwright; foi executado smoke HTTP do Expo Web.
- A migration não foi aplicada a uma instância real do banco. Ela será executada pelo Flyway no ambiente que inicializar a aplicação.
- Não foi gerado build nativo/Expo.
