# SaÃ­da

- Status final: concluido

## Entregas

- Os modais de notificações e busca agora respeitam a safe area em cima e embaixo.
- O contexto de safe area é medido separadamente dentro de cada janela modal; o teclado mantém o comportamento existente.
- Alterados `NotificationsModalView.tsx` e `SearchModalView.tsx`. `SearchModalModel.ts` e `_layout.tsx` ficaram inalterados.

## ValidaÃ§Ãµes

- `git diff --check`: passou.
- `npm run typecheck`: ainda falha devido a incompatibilidades de tipos existentes no app; não foi possível validar visualmente em um device/emulador.

## PendÃªncias e prÃ³ximo passo

Nenhuma pendência de implementação. A validação visual pode ser feita ao executar o app em iOS e Android.
