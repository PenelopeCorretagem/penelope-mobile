# Planejamento

- Status: aprovado

## Contexto e módulo

Frontend: `trend-analysis` já recebe a lista dinamicamente da API e tolera 404 de forecast; o controle expande todos os bairros sem altura/rolagem limitada. API Java fixa `itbi-apartments-v3` em `JdbcMarketTrendReader`. ETL CLI e `calculate_all` já usam regra v2 dinâmica, mas `calculate_itbi_trends` não grava `guide_count`, os models/migrations 0013/0014 foram removidos da branch atual, enquanto o schema local segue em revision 0014 e `evaluate_itbi_forecast.py` está não rastreado e importa `domain.itbi_forecast`, ausente. A v2 simulada no banco local produz 141 bairros, 107 com mediana válida em 2025, em 2.256 linhas anuais e 614 comparações para 2010–2025; a lista não significa 141 previsões.

## Plano de implementação

1. Restaurar do histórico local do próprio projeto o Ridge `itbi-ridge-panel-v1`, migrations 0013/0014, campos/tabelas ORM e CLI `calculate-itbi-forecast`; usar v2 como padrão da série e da previsão.
2. Restaurar a contagem de guias na materialização, usando o mesmo escopo de fonte, corte e normalização v2; incluir coluna opcional no modelo e migration em cadeia com o revision 0012.
3. Configurar o leitor JDBC Java para selecionar v2 e atualizar fixtures dos testes. Não alterar a forma dos endpoints.
4. Manter o mobile consumindo dinamicamente a lista; limitar o menu do filtro com rolagem vertical para listas longas e manter o card sem previsão como estado válido.
5. Reexecutar migrations, materializar snapshot v2 e previsões v2 de forma aditiva no banco local; verificar API retorna bairros e forecast quando disponível.

## Validação e riscos

Executar testes unitários Ridge/forecast e regras v2/contagem de guias; teste Java `MarketTrendControllerTest`; `npm run typecheck`; validar migrations e consultas reais. Riscos: rótulos informados na fonte não são limites oficiais e incluem possíveis nomes não oficiais; o Ridge pode prever menos bairros que a série se faltar amostra consecutiva; snapshots antigos terão `guide_count=NULL`. Manter históricos v1/v3 existentes como snapshots imutáveis. Worktrees: ETL `main` com alterações locais existentes, API `feat/tendencies` com README modificado, mobile `feat/tendencies` limpo; preservar tudo que já estava no worktree.
