# Planejamento

- Status: aprovado

## Contexto e módulo

O erro está no tab bar customizado de `src/app/(private)/(tabs)/_layout.tsx`. A versão instalada do Expo Router fornece `emitter` e `navigateToTab`, não a propriedade `navigation` assumida pelo componente atual.

## Plano de implementação

1. Tipar o callback do tab bar com `BottomTabBarProps` da API instalada.
2. Emitir `tabPress` via `emitter`, trocar de aba via `navigateToTab` e usar a navegação do descriptor para fornecer parâmetros à aba de análise.
3. Preservar a ação de voltar ao topo da pilha ao pressionar novamente a aba ativa, usando a API pública `router.dismissAll()` quando houver pilha para dispensar.

## Validação e riscos

Executar `npm run typecheck`, revisar as alterações e validar o scaffold com `validate-run.ps1`. Risco: diferença entre a versão documentada no `AGENTS.md` e os pacotes efetivamente instalados; seguir os tipos instalados.
