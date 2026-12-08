# Estratégia de testes — cm

Status: aprovada em 2026-12-08

| Parte | Risco principal | Tipos | Ferramenta | Roda em |
|---|---|---|---|---|
| CLI e Git | Commit sem confirmação ou com mensagem errada | integração em repo temporário | `node:test` | local, PR |
| Gerador | Falha do `claude` virar mensagem de commit; ferramentas habilitadas | integração com `claude` falso no `PATH` | `node:test` | local, PR |
| Qualidade da mensagem | Fora do padrão ou em outro idioma | manual com `claude` real | 3 diffs reais | antes de fechar a meta |
| Instalação | Pacote instalado não executa | smoke manual | `yarn global add` com prefixo temporário | antes de fechar a meta |

Estático: `tsc --noEmit`, `prettier --check` e gitleaks. O `claude` real nunca roda no CI. Sem gate de cobertura. Bug corrigido entra com teste de regressão.

## Rastreabilidade
US-01 a US-04: testes de integração com o `claude` falso; US-01 também na checagem manual.

## Comandos
```bash
yarn typecheck
yarn lint
yarn test
```
