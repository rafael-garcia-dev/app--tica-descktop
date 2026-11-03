# CrisOtica Desktop · Sistema de Gestão para Óticas

Aplicativo desktop nativo de alta performance para gerenciamento completo de clientes e histórico de receitas oftalmológicas, desenvolvido com arquitetura moderna e focado em privacidade operacional 100% offline.

---

## Sobre o Projeto

O CrisOtica Desktop foi concebido para eliminar a dependência de infraestruturas em nuvem e mensalidades de servidores externos em pequenos estabelecimentos comerciais. Rodando diretamente na máquina local do cliente, o sistema oferece carregamento instantâneo, persistência segura de dados e uma interface limpa e responsiva.

Este projeto serve como template comercial reutilizável e demonstra domínio avançado na integração de ecossistemas web modernos com o backend de alta performance através do ecossistema Tauri.

---

## Tecnologias e Stack

- **Frontend e Roteamento:** React 18, React Router, Tailwind CSS
- **Engine Desktop Nativa:** Tauri v2
- **Persistência de Dados (Local):** SQLite (`@tauri-apps/plugin-sql`)

---

## Pré-requisitos e Ambiente de Desenvolvimento

Para rodar ou compilar o projeto localmente, certifique-se de ter instalado em sua máquina:
- Node.js e npm
- Rust
- Dependências de sistema do GTK/WebKit (ex: `libwebkit2gtk-4.1-dev`, `pkg-config`)

---

## Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/Rafaelgmotion/app--tica-descktop.git](https://github.com/Rafaelgmotion/app--tica-descktop.git)
   cd app--tica-descktop