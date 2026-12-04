# Planejamento

- Status: concluido

## Contexto e mÃ³dulo

`src/app/_layout.tsx` já envolve a aplicação com `SafeAreaProvider`. Os dois modais ocupam toda a tela e suas views não aplicam insets. `SearchModalModel.ts` contém transformações puras e não é local apropriado para layout.

## Plano de implementaÃ§Ã£o

1. Envolver o conteúdo dos dois modais de notificações com `SafeAreaView` de `react-native-safe-area-context`, nas bordas superior e inferior.
2. Envolver o conteúdo do modal de busca com SafeAreaView, preservando o KeyboardAvoidingView e seu comportamento por plataforma.
3. Não alterar o layout raiz nem o SearchModalModel, pois o provider já está instalado e o Model é independente de UI.

## ValidaÃ§Ã£o e riscos

Executar `npm run typecheck`, revisar os arquivos alterados e validar o scaffold do run. Confirmar que erros existentes de outros módulos são distinguidos de erros novos.
