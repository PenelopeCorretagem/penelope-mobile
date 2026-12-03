# Saída

- Status final: parcial

## Entregas

Ao abrir Tendências pela aba Imóveis com um detalhe ativo, o app passa o ID e tenta selecionar automaticamente o bairro. O card também explica “sinal neutro experimental” em português e inglês. Se não houver bairro identificável, o app avisa e não exibe uma série como se pertencesse ao imóvel.

## Validações

`npm run typecheck`, parse das traduções e `git diff --check` aprovados.

## Pendências e próximo passo

Para a seleção automática funcionar com os anúncios atuais, o backend e a fonte do catálogo precisam fornecer o bairro real: hoje a resposta de endereço só contém `city`, `region`, `uf` e coordenadas. Não é seguro inferir bairro a partir de região ampla.
