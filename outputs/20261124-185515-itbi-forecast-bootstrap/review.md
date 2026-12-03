# Revisão

- Status: concluído
- Veredito: ajustes pendentes de validação com banco real

## Achados

- Não foram encontrados defeitos nos fluxos de forecast cobertos pelos testes
	unitários, testes Spring focados ou typecheck alternativo.
- A série e previsão reais não foram executadas contra MySQL nesta sessão por
	ausência de credenciais ETL.
- A suíte Python completa mantém uma falha fora do escopo: teste de
	`calculate_all` referencia símbolo ausente no CLI atual.
- `npm run typecheck` é bloqueado pelo TS5101 preexistente em `tsconfig.json`;
	`tsc --noEmit --ignoreDeprecations 6.0` passa sem alterações no tsconfig.

## Checklist e validações

- Modelo puro separado do acesso ao banco; execução temporal usa apenas anos-alvo
	passados em cada fold.
- Snapshot histórico identificado por versão e parâmetros; execução e previsões
	persistidas atomicamente, com histórico imutável.
- Endpoint Java lê resultados persistidos e não roda modelo durante request.
- Gemini recebe fatos calculados, usa `store: false` e falhas retornam estado
	`UNAVAILABLE` sem indisponibilizar os números.
- Mobile mantém MVVM; View não chama HTTP diretamente; rotas centralizadas em
	`API_ROUTES`; contempla loading, erro, ausência de previsão e explicação opcional.
- Ruff, 85 testes Python sem o teste fora de escopo, 67 testes Java e typecheck
	alternativo passaram; migration head é `0013`.
