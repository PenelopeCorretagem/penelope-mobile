# Entrada

- Run ID: 20261205-144431-abrir-tendencias-do-imovel
- Criado em: 2026-12-05T14:44:31-03:00
- Status: aprovado

## Tarefa recebida

Adicionar ação no detalhe do imóvel para abrir Tendências com o propertyId do anúncio ativo

## Objetivo e escopo

Adicionar no detalhe de cada imóvel uma ação para abrir Tendências com o ID do anúncio, permitindo que a tela resolva automaticamente o bairro correspondente.

## Critérios de aceite

- O detalhe mostra botão traduzido PT/EN com ícone e estilo coerentes com as ações existentes.
- O botão navega para `APP_ROUTES.trendAnalysis` passando `propertyId` válido.
- A tela de tendências usa o contexto para selecionar o bairro ou apresenta o estado de indisponibilidade existente.
- `npm run typecheck` passa.

## Restrições, suposições e fora do escopo

Não criar rota nova nem chamada de API na View; reutilizar o carregamento já existente na ViewModel de tendências. Branch atual: `development`.
