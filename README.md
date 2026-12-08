# cm

CLI em Node/TypeScript que lê o diff em stage e sugere mensagens de commit em Conventional Commits, em PT-BR por padrão.

## Documentação
| Documento | Para quê |
|---|---|
| [docs/PRD.md](docs/PRD.md) | Problema, solução, histórias e critérios de aceite |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Partes do sistema, dados, segurança, deploy |
| [docs/TESTING.md](docs/TESTING.md) | Testes por parte, comandos e definição de pronto |
| [docs/adr/](docs/adr/) | Decisões de arquitetura |
| [DESIGN.md](DESIGN.md) | Design system (tokens, componentes, regras) |
| [docs/API.md](docs/API.md) | Contrato da API, convenções, erros e versionamento |
| [docs/DATA.md](docs/DATA.md) | Modelo de dados, migrações, retenção e backup |

## Instalação
Requer Node.js 20+, git, yarn e o [Claude Code](https://claude.com/claude-code) instalado e logado.

```bash
yarn global add https://github.com/LucasStop/cm
```

Se aparecer `command not found: cm`, ponha os binários do yarn no `PATH`: `export PATH="$(yarn global bin):$PATH"` no `~/.zshrc`.

## Uso
```bash
git add <arquivos>
cm        # mostra a mensagem sugerida e pergunta: Commitar? [s/N]
```

### Configuração (opcional)
```bash
git config --global cm.lang en    # idioma padrão; sem configurar: pt-BR
git config cm.lang pt-BR          # exceção neste repositório
git config cm.trailer "Co-authored-by: Nome <email>"   # anexado à mensagem
```

**Privacidade:** o diff em stage é enviado à Anthropic pela sua assinatura. Não rode com segredos em stage.

## Desenvolvimento
```bash
yarn install
yarn typecheck && yarn lint && yarn test
```
Detalhes em [docs/TESTING.md](docs/TESTING.md).

## Contribuindo
- Trabalho começa numa issue; branch criada pela issue (`N-slug`).
- PR com `Closes #N`, título em Conventional Commits (`tipo(escopo): resumo`).

## Licença
Licença MIT. Veja [LICENSE](LICENSE).
