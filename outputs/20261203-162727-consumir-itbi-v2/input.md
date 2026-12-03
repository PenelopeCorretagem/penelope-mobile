# Entrada

- Run ID: 20261203-162727-consumir-itbi-v2
- Criado em: 2026-12-03T16:27:27-03:00
- Status: aprovado

## Tarefa recebida

Integrar as tendências anuais da regra ITBI v2 na API e no app, mantendo a previsão experimental e as contagens anuais quando houver suporte de dados

## Objetivo e escopo

Fazer o app e a API consumirem as tendências da regra `itbi-apartments-v2`, que descobre bairros elegíveis no campo de bairro do ITBI, mantendo os gráficos, contagens de guias e previsão experimental onde houver amostras suficientes.

## Critérios de aceite

- A API lista bairros de um snapshot v2, em vez de exigir v3.
- O ETL calcula e persiste `guide_count` por bairro/ano, preservando `NULL` quando indisponível e zero para ano completo sem guias.
- A previsão Ridge e suas migrations ficam consistentes com o código da branch atual e avaliam snapshots v2.
- A API lê séries e previsões v2; bairros sem previsão continuam retornando 404 para o app tratar sem quebrar a série histórica.
- O seletor mobile permite navegar pela lista expandida de bairros, sem mudança do contrato tipado.
- Testes Python e Java focados, typecheck mobile e validação de migration passam.
- O snapshot v2 e as previsões correspondentes são recalculados no MySQL local sem apagar snapshots antigos.

## Restrições, suposições e fora do escopo

- Preservar alterações recentes de usuário no ETL, incluindo a execução unificada e mudanças de fonte.
- Não reverter ou reescrever regras v1/v2 existentes; reutilizar v2 como lista dinâmica de rótulos elegíveis.
- A análise observada é por bairro e ano, não uma previsão individual por anúncio.
- Base inicial: ETL `main`, API `feat/tendencies`, mobile `feat/tendencies`; não trocar branches.
- Dados e senhas locais permanecem fora do Git.
