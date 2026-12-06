# Input
- Status: concluído
- Objetivo: mostrar todos os anúncios se Gemini estiver indisponível.
- Escopo: contrato da API e integração do modal; preservar pesquisa normal e validação.
- Critérios: chave ausente, falha HTTP e timeout retornam fallback explícito; app limpa filtros e abre imóveis.
- Restrições: preservar alterações existentes; branch development; sugestão fix/fallback-gemini.
