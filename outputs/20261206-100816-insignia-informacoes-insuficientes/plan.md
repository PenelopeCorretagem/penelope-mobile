# Plano
- Status: aprovado
- Módulo: detalhes de imóveis; Model contém regra de disponibilidade e View exibe modal; traduções PT/EN em i18n.
- Reutilizar regra de nota inferior a 6, preservando indisponibilidade anterior e explicação para notas elegíveis.
- Adicionar regra explícita para ocultar somente explicação de nota menor que 6 independentemente do status e mensagem traduzida no modal.
- Sem mudanças em rotas, dependências, integração ou ViewModel; branch feat/insignias-informacoes-insuficientes a partir de main.
- Validar limites 5.99 e 6, estados nulo/indisponível, traduções JSON e typecheck; conferir o checklist MVVM.
- Risco: o rótulo é mensagem de apresentação e não altera os dados originais da API.

