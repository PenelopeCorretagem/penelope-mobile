# Planejamento

- Status: aprovado

## Contexto e mÃ³dulo

O `Pressable` de voz chama `handleVoiceSearch(true)`. O ViewModel verifica o módulo nativo antes de chamar `requestPermissionsAsync`, retornando silenciosamente quando o módulo está ausente. O build EAS enviado foi concluído e compilou `expo-speech-recognition`; o manifesto inclui `RECORD_AUDIO`. A validação Expo também encontrou quatro versões de patch desatualizadas.

## Plano de implementaÃ§Ã£o

1. Alinhar `expo`, `expo-file-system`, `expo-location` e `expo-router` às versões recomendadas para o SDK instalado.
2. Preservar a inicialização do pacote e acrescentar logs distintos para plataforma web, Expo Go, módulo não registrado e falha de importação.
3. Validar dependências e TypeScript; revisar o diff para confirmar que a permissão continua sendo solicitada apenas após o módulo estar disponível.

## ValidaÃ§Ã£o e riscos

- Executar `npx expo install --check`, `npm ls` dos pacotes relevantes, `npm run typecheck` e `git diff --check`.
- As atualizações de dependências nativas exigem um novo development build para teste no Android; ele não será iniciado sem solicitação.
