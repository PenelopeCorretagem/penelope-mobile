# Execução

- Status: parcial

## Alterações

`src/app/(private)/(tabs)/_layout.tsx`: ao abrir Tendências pela barra inferior a partir de um detalhe na aba Imóveis, envia o ID do anúncio.

`src/modules/properties/types/address.ts` e `src/shared/utils/advertisementNormalizer.ts`: aceitam o campo opcional `neighborhood` quando a API o fornecer.

`src/modules/trend-analysis/pages/TrendAnalysis/useTrendAnalysisViewModel.ts`: busca o imóvel pelo ID, normaliza acentos e caixa, seleciona o bairro correspondente, e só aceita `region` se for correspondência exata com bairro ITBI; evita que falhas/ausência exibam série de outro bairro e preserva seleção manual contra resposta atrasada.

`src/modules/trend-analysis/pages/TrendAnalysis/TrendAnalysisView.tsx` e traduções PT/EN: explicam o sinal neutro no card e mostram aviso quando não há correspondência para o imóvel.

Limitação encontrada: o backend mobile atual retorna `city`, `region`, `uf` e coordenadas, sem campo `neighborhood`. `region` pode ser ampla, como `Sudeste`, então não é seguro tratá-la como bairro. A correspondência automática real depende de o backend e a fonte do catálogo fornecerem o bairro.

## Comandos e resultados

- `npm run typecheck`: aprovado após as alterações.
- Parse JSON das traduções: PT e EN válidos; novas chaves presentes.
- `git diff --check`: aprovado.
- O projeto não define script de testes automatizados para o app mobile (`npm run` não lista `test`).

## Desvios, falhas e bloqueios

Desvio: não foi possível completar a seleção automática para imóveis reais sem alterar a API e a fonte dos dados, pois o backend não expõe o bairro. Para evitar associação falsa, o cliente só usa `region` se ela coincidir exatamente com um dos bairros cobertos pelo ITBI; caso contrário, mostra aviso e oferece filtro manual.
