# Instruções para manutenção

## Projeto

Ótica Desktop é um aplicativo Tauri 2 com React, Vite, Tailwind CSS e SQLite local. A entrada da interface é `src/main.jsx`. As rotas ficam em `src/App.jsx` e estão descritas em [docs/ROTAS.md](docs/ROTAS.md). O plugin SQLite é registrado em `src-tauri/src/lib.rs`.

## Identidade e dados

- Use `src/config/brand.js` para o nome do estabelecimento e os tokens `brand.primary*` do Tailwind para as cores da marca. As cores de erros e exclusão são semânticas.
- A versão neutra abre `sqlite:otica_local.db` no diretório de configuração do aplicativo. O identificador em `src-tauri/tauri.conf.json` faz parte da identidade da instalação e afeta o diretório resolvido pelo Tauri.
- Mudanças no identificador, na localização do banco ou no esquema exigem teste de atualização com dados fictícios ou cópia autorizada e sanitizada. A versão neutra foi definida para novas instalações.
- Use parâmetros nas consultas SQL. Mantenha as permissões do Tauri restritas aos recursos necessários.
- Mantenha bancos, backups, CPFs, receitas e credenciais fora do Git, de logs e dos artefatos do GitHub Actions.
- Preserve os avisos de autoria e as licenças de terceiros.

## Validação

- Rode `npm ci` e `npm run build` para conferir a interface.
- Use o Tauri para validar os fluxos que acessam o SQLite.
- Ao editar o empacotamento, valide o instalador conforme [docs/BUILD-WINDOWS.md](docs/BUILD-WINDOWS.md).
