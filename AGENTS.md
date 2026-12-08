# cm

Contexto do projeto para a CLI de IA. Regras globais em `~/.claude/CLAUDE.md` valem; aqui só o específico do repo. `CLAUDE.md` e `GEMINI.md` são symlinks para este arquivo.

## O que é
CLI em Node/TypeScript (instalado pelo GitHub; comandos do projeto com yarn) que lê o diff em stage e sugere commits em Conventional Commits PT-BR.
Perfil: back · Stack: Node.js 20+ e TypeScript (ver `.projeto.yml`)

## Documentação (ler antes de mexer)
- [docs/PRD.md](docs/PRD.md): problema, histórias e critérios de aceite
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): partes do sistema e decisões (ADR em docs/adr/)
- [docs/TESTING.md](docs/TESTING.md): quais testes valem para cada parte e como rodar
- [DESIGN.md](DESIGN.md): design system
- [docs/API.md](docs/API.md): contrato da API (OpenAPI), convenções de erro e versionamento
- [docs/DATA.md](docs/DATA.md): entidades, migrações, retenção e backup

## Regras de fluxo
- Mudança de comportamento atualiza PRD/ARCHITECTURE/TESTING no mesmo PR.
- Teste no nível certo conforme `docs/TESTING.md`; bug corrigido ganha teste de regressão.
- Estratégia de testes e arquitetura precisam de "aprovado em AAAA-MM-DD" (Lucas) antes da implementação.
- Perfil back: contrato primeiro. Mudança de endpoint atualiza o OpenAPI e `docs/API.md` antes (ou junto) do código; consumidor não pode quebrar sem versão nova.
- Migração é reversível e testada subindo e descendo; mudança destrutiva em duas etapas (`docs/DATA.md`).
- Sem UI própria: não há `design/`. O `DESIGN.md` cobre convenções de API, mensagens e documentação.

## Comandos
- Instalar: `yarn install`
- Build: `yarn build`
- Testes: `yarn test`
- Lint/typecheck: `yarn lint && yarn typecheck`

## Convenções
- Fluxo em `src/cm.ts`; terminal e argumentos em `src/cli.ts`.
- Sem dependência de execução.

## Notas do projeto
- Brief do projeto: [docs/brief.md](docs/brief.md).
- Decisões registradas: [docs/decisoes.md](docs/decisoes.md).
- Chama o Claude Code em modo headless (`claude -p`) usando a cota da assinatura, sem API paga.
- Instalado pelo GitHub; comandos do projeto executados com yarn.
