# Revisão

- Status: concluído
- Veredito: aprovado com pendência de contrato backend

## Achados

- Pendência funcional: o backend não inclui bairro no endereço do anúncio; imóveis cuja `region` não coincida exatamente com um bairro ITBI não podem ser associados automaticamente até o contrato e a fonte fornecerem o bairro.
- Correspondência ausente limpa a série e apresenta aviso, evitando dados de bairro incorreto.

## Checklist e validações

Navegação mantém `APP_ROUTES`; lógica de estado permanece no ViewModel; View não faz chamadas HTTP; strings localizadas em PT/EN. `npm run typecheck`, parse das traduções e `git diff --check` aprovados. Não há script de testes mobile.
