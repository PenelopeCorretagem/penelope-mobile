# Entrada

- Run ID: 20261128-001555-grafico-itbi-por-ano
- Criado em: 2026-11-28T00:15:55-03:00
- Status: executado
- Branch atual: conforme worktrees existentes; nenhuma branch será criada

## Tarefa recebida

Adicionar grafico anual de guias ITBI por bairro na tela de tendencias, com contagem identificada e estados de dados indisponiveis

## Objetivo e escopo

Exibir no aplicativo a quantidade anual de guias ITBI por bairro informado,
separada da amostra usada no cálculo do preço. Incluir ETL, API e frontend.

## Critérios de aceite

- Contar registros aceitos da fonte ITBI por bairro e ano da transação, usando
	as cargas e o corte de pagamento do snapshot, sem limitar à amostra de preço.
- Não apresentar anos incompletos nem snapshots antigos sem a nova contagem como
	zero; preservar explicitamente a indisponibilidade.
- Mostrar gráfico de barras anual filtrável por bairro e período, com número por
	ano acessível em texto e identificação de que guias não equivalem a vendas únicas.
- Preservar cálculo de previsão, mediana, API existente e navegação.
- Validar com testes de ETL, contrato API, typecheck e, quando possível, MySQL real.

## Restrições, suposições e fora do escopo

- A origem são guias pagas e aceitas na importação; algumas não são compra e venda,
  podem representar frações e não devem ser apresentadas como vendas únicas.
- O campo de bairro é informado na fonte, sujeito a ausências e inconsistências.
- Considerar o ano da transação e o corte de pagamentos escolhido no snapshot.
- Não alterar a regra do modelo preditivo nem conceder recomendações de investimento.
- Preservar alterações preexistentes e não alterar dados pessoais ou credenciais.
