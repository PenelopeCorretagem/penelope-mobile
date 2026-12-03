# Planejamento

- Status: executado com desvio registrado

## Contexto e módulo

- Repositório executor: `penelope-data-intelligence`, branch `main`.
- `calculate-itbi-trends` já materializa `itbi_trend_run` e
	`itbi_neighborhood_year`; estes snapshots são a única fonte do treino.
- `ItbiNeighborhoodYear` contém bairro, ano, contagem, mediana, estados de
	disponibilidade e comparação anual.
- Não há preditor nem tabelas de previsão nos modelos atuais. Os stubs locais
	em `domain/itbi_forecast.py`, `services/evaluate_itbi_forecast.py` e
	migration `0013` estão vazios e serão completados, não substituídos por outra
	implementação.
- A feature da tela segue pendente e será ligada ao contrato depois deste marco.

## Plano de implementação

1. Adicionar scikit-learn à dependência e atualizar `uv.lock`.
2. Implementar em `domain/itbi_forecast.py` tipos puros, preparação de exemplos,
	Ridge regularizado, backtest walk-forward por ano-alvo, baselines e métricas.
3. Implementar modelo ORM e migration `0013` para execuções e previsões por
	bairro, preservando histórico; integrar serviço e comando CLI.
4. Expor previsão persistida em rota autenticada Spring e adicionar endpoint
	separado para explicação Gemini opcional, sem recalcular números na API.
5. Ligar a tela existente ao service/API via ViewModel, retirar mocks e mostrar
	histórico observado, previsão, estado de disponibilidade e explicação.
6. Documentar o fluxo e preservar as alterações atuais de outras frentes.

## Validação e riscos

- Testes sintéticos para vazamento temporal, baselines, amostra insuficiente,
	persistência e previsão do próximo ano.
- Testes Spring para reader/controller e provedor Gemini usando servidor HTTP
	local; suíte de migrations MySQL depende de `TEST_DATABASE_URL`.
- Typecheck e validação MVVM mobile; executar toda a suíte unitária, Ruff e
	`alembic heads`.
- Risco: poucos anos efetivamente observados limitam a avaliação; o modelo e
	qualquer sinal serão rotulados como experimentais e comparados aos baselines.
- Risco: sem credenciais ETL locais, não será possível calcular previsão sobre
	o snapshot MySQL real nesta sessão.
