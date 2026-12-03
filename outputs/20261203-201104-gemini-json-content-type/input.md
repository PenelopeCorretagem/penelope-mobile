# Entrada

- Run ID: 20261203-201104-gemini-json-content-type
- Criado em: 2026-12-03T20:11:04-03:00
- Status: concluido

## Tarefa recebida

Corrigir e verificar o envio do payload JSON para a Gemini Interactions API após erro 400 de sintaxe.

## Objetivo e escopo

Investigar o HTTP 400 retornado pela Gemini Interactions API e garantir que o backend envie o payload como JSON.

## CritÃ©rios de aceite

- Enviar o mapa de request serializado por conversor JSON com Content-Type `application/json`.
- Teste do provedor valida Content-Type e corpo JSON.
- Testes direcionados passam.

## RestriÃ§Ãµes, suposiÃ§Ãµes e fora do escopo

Não realizar chamadas externas com credenciais reais nem registrar chaves no workspace.
