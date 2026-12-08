# PRD — cm

CLI em Node/TypeScript que lê o diff em stage e sugere a mensagem de commit em Conventional Commits, em PT-BR por padrão.

## Problem Statement
Escrever mensagens de commit padronizadas a partir do diff em stage consome tempo no fluxo diário.

## Solution
O `cm` envia o diff em stage ao Claude Code headless (`claude -p`), mostra a mensagem e commita só com confirmação.

## User Stories

| ID | História | Critério de aceite (dado / quando / então) |
|---|---|---|
| US-01 | Como dev, quero uma mensagem sugerida | Dado um diff em stage, quando rodo `cm`, então vejo `tipo(escopo): resumo` e um corpo com o porquê, no idioma configurado. |
| US-02 | Como dev, quero decidir antes do commit | Dada a sugestão, quando respondo `s`, então o commit é criado com ela; qualquer outra resposta, ou sem terminal interativo, não commita. |
| US-03 | Como dev, quero erro claro | Sem stage, o `cm` avisa e não chama o `claude`. Se o `claude` não existir, falhar, não tiver login ou devolver vazio, mostra o erro, sai com código diferente de 0 e não commita. |
| US-04 | Como dev, quero idioma e trailer por repositório | Dado `cm.lang` no git config, a mensagem é pedida nesse idioma (padrão `pt-BR`). Dado `cm.trailer`, a linha aparece na mensagem antes da confirmação e entra no commit. Valor inválido gera erro sem chamar o `claude`. |

## Implementation Decisions
- Node.js e TypeScript; instalação pelo GitHub, sem publicar no npm.
- Usa a cota da assinatura, sem chave de API.

## Testing Decisions
- Ver [TESTING.md](TESTING.md). O mais pesado é nunca commitar sem confirmação.

## Out of Scope
- Descrição de PR e configuração compartilhada de repositórios (v2).
