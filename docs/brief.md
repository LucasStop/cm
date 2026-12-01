# CLI de commit e PR (cm): brief

## Objetivo
Ler o diff em stage e sugerir a mensagem de commit em Conventional Commits PT-BR.

## Stack
Node.js, TypeScript, distribuído pelo npm (comandos do projeto com yarn).

## Escopo do MVP
- Lê o diff em stage e sugere o commit em Conventional Commits PT-BR

## Depois (v2)
- Descrição de PR a partir dos commits e do template do repo

## Decisões já tomadas
- O `cm` chama o Claude Code em modo headless (`claude -p`) para gastar a cota da assinatura e não uma API paga.
- O CLI de commit usa a mesma configuração de repos dos demais projetos da Trilha Dev.

## Marcos
- Semana 2: `cm` publicado em repo separado.

## Definição de pronto
- CLI com README e instalável.
