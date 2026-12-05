# Entrada

- Run ID: 20261204-190910-align-expo-speech-diagnostics
- Criado em: 2026-12-04T19:09:10-03:00
- Status: concluído

## Tarefa recebida

Alinhar patches recomendados do Expo e diagnosticar módulo de reconhecimento de fala em runtime

## Objetivo e escopo

Alinhar os patches Expo identificados por `expo install --check` e tornar explícitas as razões pelas quais a pesquisa por voz não alcança a solicitação de permissão.

## CritÃ©rios de aceite

- O botão de voz continua preservando a sequência: localizar módulo nativo, solicitar permissão, iniciar reconhecimento.
- Web, Expo Go, módulo nativo ausente e falha de importação deixam diagnósticos explícitos no console.
- As quatro dependências apontadas pelo Expo ficam nas versões recomendadas.
- `expo install --check` passa; executar typecheck e registrar qualquer bloqueio não relacionado ao loader.

## RestriÃ§Ãµes, suposiÃ§Ãµes e fora do escopo

- Não alterar o comportamento da tela nem permissões/configuração nativa que já estão presentes.
- Não gerar nem instalar um novo build EAS nesta execução; a validação em dispositivo dependerá de um novo development build após a atualização das dependências nativas.
