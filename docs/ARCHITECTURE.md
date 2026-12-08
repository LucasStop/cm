# Arquitetura — cm

Status: aprovada em 2026-12-08

## Partes

| Parte | Responsabilidade | Tecnologia | Depende de |
|---|---|---|---|
| CLI | Fluxo, confirmação, código de saída | Node.js 20+ | Git, Gerador |
| Git | `git diff --staged` e `git commit -F -` | `node:child_process` | git |
| Gerador | Montar o prompt e chamar o `claude -p` | `node:child_process` | Claude Code instalado e logado |

## Fluxo
Lê o diff, chama o `claude`, recusa saída fora de Conventional Commits, mostra a mensagem, pergunta `[s/N]` e commita.

## Segurança
- O diff sai da máquina para a Anthropic, pela assinatura do usuário. O README avisa.
- O diff é conteúdo não confiável: o `claude` roda com `--safe-mode` (sem hooks, plugins nem `CLAUDE.md`), `--tools ""`, `--strict-mcp-config` e `--no-session-persistence`, e o diff vai por stdin, sem shell.
- A mensagem é mostrada inteira antes da confirmação, sem sequências de controle de terminal.

## Decisões
- Sem dependência de execução.
- Configuração em `git config` (`cm.lang`, `cm.trailer`), sem arquivo próprio; local vale sobre global.
- Diff acima de 200 KB é recusado com mensagem, em vez de truncado.

## Distribuição
`yarn global add https://github.com/LucasStop/cm`; o script `prepare` compila na instalação.
