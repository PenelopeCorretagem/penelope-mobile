# Planejamento

- Status: aprovado

## Contexto e módulo

Módulo `trend-analysis`. A View concatenava `trend.forecast.modelError` (modelo e MAE) com `trend.forecast.disclaimer`. A frase de aviso já está traduzida em `i18n/idiomas/pt.json` e `en.json`. O ViewModel seleciona inicialmente `response.neighborhoods[0]`; o filtro de bairro altera essa seleção manualmente e a rota Expo não passa parâmetro de bairro.

## Plano de implementação

Substituir a concatenação na View por somente `trend.forecast.disclaimer`. Não alterar ViewModel, rota ou integração por imóvel. Responder que, no estado atual, abrir outro imóvel não muda o bairro automaticamente; a pessoa precisa selecionar o bairro no filtro.

## Validação e riscos

Executar `npm run typecheck` no app. Revisar a alteração e validar os outputs com `validate-run.ps1`. Risco baixo: alteração somente na apresentação do texto; a chave de tradução permanece localizada nos dois idiomas.
