# Revisão

- Status: concluído
- Veredito: aprovado com ressalvas de validação preexistentes

## Achados

- A limitação anterior era estrutural: cada notificação guardava apenas um `advertisement_id`, e o job criava registros por imóvel. Excluir a linha da central também podia apagar a única referência usada para deduplicação.
- A nova tabela associativa preserva os IDs de cada agrupamento e permite deduplicação individual mesmo após exclusão soft-delete da central.
- A tela de imóveis originalmente consultava apenas três tipos, apesar de o backend também aceitar `APARTAMENTO`; o caminho dos agrupamentos agora consulta todos os anúncios ativos e mantém a ordem dos IDs da notificação.
- A migration mantém compatibilidade com registros antigos por meio do campo singular e do backfill.
- A execução do cron permanece a cada minuto.

## Checklist e validações

- [x] Agrupamento por usuário e quantidade no título/mensagem.
- [x] Associação recuperável e deduplicação individual persistente.
- [x] Preferências de categoria e push independentes.
- [x] Compatibilidade de push e notificações legadas.
- [x] Tela/modal e navegação de um ou vários anúncios.
- [x] Anúncios de todos os tipos ativos carregados ao abrir um agrupamento.
- [x] Suíte backend completa aprovada.
- [x] Expo Web respondeu HTTP 200.
- [x] Intervalo de um minuto confirmado em `application.yml`, `application-dev.yml` e fallback do job.
- [ ] Typecheck global do app: bloqueado por erros de tipo preexistentes em telas fora do agrupamento.
- [ ] Aplicação da migration e build nativo: não executados neste ambiente.
