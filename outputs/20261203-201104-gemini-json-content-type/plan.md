# Planejamento

- Status: concluido

## Contexto e mÃ³dulo

O Gemini respondeu HTTP 400 com erro de sintaxe no payload. O provedor serializava manualmente o mapa para String e não declarava o Content-Type JSON; o `RestClient` pode tratá-lo como texto em vez de JSON.

## Plano de implementaÃ§Ã£o

1. Definir explicitamente `application/json` no POST.
2. Passar o mapa de request diretamente ao conversor Jackson do `RestClient`.
3. Fortalecer o teste do provedor para verificar o Content-Type e continuar analisando o JSON recebido.

## ValidaÃ§Ã£o e riscos

Executar os testes de Gemini e interpretação da busca. Não usar a chave compartilhada pelo usuário para chamadas externas; requer rotação por ter sido exposta.
