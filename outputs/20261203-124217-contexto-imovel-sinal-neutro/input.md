# Entrada

- Run ID: 20261203-124217-contexto-imovel-sinal-neutro
- Criado em: 2026-12-03T12:42:17-03:00
- Status: recebido

## Tarefa recebida

Integrar o bairro do imóvel aberto à aba de tendências e explicar o sinal neutro experimental no card

## Objetivo e escopo

Ao abrir a aba Tendências a partir de um imóvel, selecionar automaticamente a série do bairro desse imóvel quando houver correspondência nos bairros cobertos pelo ITBI. Explicar no card o significado de “sinal neutro experimental”.

## Critérios de aceite

- A aba passa o imóvel ativo ao abrir Tendências a partir da aba Imóveis.
- O bairro do imóvel é comparado sem diferença de caixa ou acentos com a lista de bairros ITBI.
- Se não houver correspondência ou não for possível carregar o imóvel, mostrar aviso e não apresentar silenciosamente os dados de Moema como se fossem do imóvel.
- O card explica em português e inglês que sinal neutro significa previsão dentro do erro médio histórico do modelo.
- `npm run typecheck` passa.

## Restrições, suposições e fora do escopo

- A integração ocorre ao tocar na aba Tendências enquanto a aba Imóveis está ativa e exibe um imóvel; a navegação normal mantém o bairro padrão/última seleção.
- Não expandir a cobertura de bairros do dataset ITBI nem alterar o modelo.
- Branch atual: `development`; preservar alterações existentes no worktree.
