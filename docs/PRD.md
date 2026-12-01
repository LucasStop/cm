# PRD — cm

CLI em Node/TypeScript que lê o diff em stage e sugere mensagens de commit em Conventional Commits PT-BR.

## Problem Statement
Escrever mensagens de commit padronizadas em Conventional Commits em PT-BR a partir do diff em stage consome tempo no fluxo diário.

## Solution
CLI em Node/TypeScript que lê o diff em stage e chama o Claude Code em modo headless (`claude -p`) para sugerir a mensagem de commit.

## User Stories
Cada história tem critério de aceite, que vira teste (ver [TESTING.md](TESTING.md), seção Rastreabilidade).

| ID | História | Critério de aceite (dado / quando / então) |
|---|---|---|
| US-01 | Como <papel>, quero <ação>, para <benefício> | Dado <contexto>, quando <ação>, então <resultado> |

## Implementation Decisions
- Plataforma e stack: Node.js, TypeScript, npm (comandos do projeto com yarn)
- Partes do sistema: ver [ARCHITECTURE.md](ARCHITECTURE.md).
- Decisões técnicas e de produto: ver [decisoes.md](decisoes.md).


## Testing Decisions
- Estratégia e matriz por parte: [TESTING.md](TESTING.md).
- <PREENCHER: o que torna um bom teste aqui, módulos que merecem teste mais pesado>

## Out of Scope
- Descrição de PR a partir dos commits e do template do repo (v2).

## Further Notes
- Marco: Semana 2 — `cm` publicado em repo separado. Pronto quando: CLI com README e instalável.
