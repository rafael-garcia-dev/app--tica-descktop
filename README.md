# Ótica · Sistema de Gestão de Clientes (Desktop)

Aplicativo desktop nativo em **React (Vite) + Tauri v2 + SQLite** para cadastro de clientes de uma ótica e histórico de atendimentos (receitas para longe e para perto, OD/OE), operando 100% offline de forma local na máquina.

## Stack do Projeto

- **Frontend:** React 18 + React Router + Tailwind CSS
- **Build & Desktop Wrapper:** Tauri v2
- **Banco de Dados Local:** SQLite (`@tauri-apps/plugin-sql`) persistido localmente no computador

## Como Rodar em Desenvolvimento

Certifique-se de ter o [Rust](https://www.rust-lang.org/) e o Node.js instalados na sua máquina.

1. Instale as dependências do Node:
   ```bash
   npm install