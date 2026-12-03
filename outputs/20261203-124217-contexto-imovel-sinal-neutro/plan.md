# Planejamento

- Status: aprovado

## Contexto e módulo

Shell Expo Router: a aba Imóveis é um Stack e seus detalhes contêm `params.id`. O custom tab bar pode ler a rota ativa e enviar o ID à aba Tendências. A API de anúncio existente carrega o endereço; o normalizador preserva `address`. A inspeção do backend revelou que `AddressResponse` não tem bairro e `region` é ampla (os mocks usam `Sudeste`), não necessariamente bairro. O cliente aceita `neighborhood` de forma futura e usa `region` apenas em correspondência exata com o catálogo ITBI. O modelo classifica `SINAL_NEUTRO` quando a variação prevista fica entre menos e mais o MAE do backtest.

## Plano de implementação

1. No custom tab bar, quando a origem ativa for Imóveis, localizar o ID do detalhe ativo e passá-lo como parâmetro para Tendências; entradas sem detalhe enviam contexto vazio.
2. Preservar `neighborhood` no tipo/normalizador do anúncio. Na ViewModel, carregar o anúncio, normalizar caixa e diacríticos, mapear primeiro o bairro e depois `region` somente quando coincidir exatamente com um bairro ITBI. Sem correspondência, limpar a série e mostrar aviso explícito. Seleção manual continua disponível.
3. Adicionar explicação localizada de sinal neutro e renderizá-la somente quando o sinal for `SINAL_NEUTRO`.

## Validação e riscos

Executar `npm run typecheck`, validar sintaxe/parse dos JSON de tradução e revisar o fluxo de rota e estados. Pendência: o backend atual não entrega bairro no anúncio; sem adicionar esse dado à API e à sua fonte, a seleção automática real só ocorre quando `region` coincidir exatamente com um bairro ITBI. A tela não associa a série padrão ao imóvel.
