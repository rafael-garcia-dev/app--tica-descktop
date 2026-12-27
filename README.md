# Ótica Desktop

Aplicativo desktop para cadastro de clientes e acompanhamento do histórico de receitas e atendimentos em óticas. Desenvolvido por **Rafael Garcia**. A primeira implantação foi vendida e está em uso em uma ótica.

## O que o aplicativo faz

- Cadastra e busca clientes por nome, CPF ou telefone.
- Registra atendimentos e dados da receita de longe e de perto.
- Consulta, edita e exclui registros pela interface local.

O aplicativo usa React, Vite e Tailwind CSS na interface, Tauri 2 no desktop e SQLite no computador da loja. Os fluxos de cadastro e consulta funcionam localmente.

## Desenvolvimento

Instale Node.js, Rust e os [pré-requisitos do Tauri](https://v2.tauri.app/start/prerequisites/) para o seu sistema. O projeto declara Rust 1.90 como mínimo.

```bash
npm ci
npx --no-install tauri dev
```

Para conferir apenas a compilação da interface, rode `npm run build`. As operações com SQLite precisam da janela do Tauri.

## Marca e distribuição

| Tarefa | Arquivo |
| --- | --- |
| Trocar o nome exibido no cabeçalho | [src/config/brand.js](src/config/brand.js) |
| Ajustar as cores da interface | [tailwind.config.js](tailwind.config.js) |
| Gerar e baixar o instalador Windows | [docs/BUILD-WINDOWS.md](docs/BUILD-WINDOWS.md) |
| Consultar rotas e comportamento | [docs/ROTAS.md](docs/ROTAS.md) |
| Orientar manutenção e agentes de IA | [AGENTS.md](AGENTS.md) |

## Autoria e licenciamento

Projeto de [Rafael Garcia](https://github.com/rafael-garcia-dev). O repositório é público para consulta e portfólio. Para uso comercial, consulte a [licença proprietária](LICENSE).
