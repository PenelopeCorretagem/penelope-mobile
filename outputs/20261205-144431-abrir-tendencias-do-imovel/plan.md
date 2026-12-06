# Planejamento

- Status: aprovado

## Contexto e módulo

`PropertyDetailsViewModel` já conhece o ID de anúncio da rota e usa `APP_ROUTES` para galeria/planta. `TrendAnalysisViewModel` aceita o parâmetro `propertyId`, busca o anúncio, resolve bairro via endereço e seleciona a série v2 disponível. `actionButtonsSection` contém botões full-width com ícone e tradução.

## Plano de implementação

Adicionar ação `openNeighborhoodTrends` no ViewModel do detalhe usando `router.push` com `APP_ROUTES.trendAnalysis` e `propertyId`; expor a ação e renderizar botão junto às ações existentes; adicionar tradução PT/EN.

## Validação e riscos

Executar `npm run typecheck`, validar chaves JSON e outputs. Risco: se o backend ainda não tiver `address.neighborhood` preenchido ou se o bairro não estiver coberto pela regra v2, o fluxo abre Tendências mas mostra aviso de bairro não disponível, sem associar uma série errada.
