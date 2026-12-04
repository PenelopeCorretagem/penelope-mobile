# RevisÃ£o

- Status: concluido
- Veredito: aprovado

## Achados

- A rota está protegida mesmo que alguém a inclua por engano em `public-paths`, pois a regra `authenticated()` precede a regra das rotas públicas.
- O cliente busca o token e não envia a interpretação sem sessão.
- O teste confirma 403 para chamada anônima; os testes existentes de interpretação continuam passando.

## Checklist e validaÃ§Ãµes

- Testes Maven direcionados: 12 passaram.
- JSON de `en.json` e `pt.json`: válido.
- `git diff --check`: passou.
- Typecheck do app permanece bloqueado por erros preexistentes sem relação com essa alteração.
