# Rotas do aplicativo

A tabela acompanha as rotas registradas em [src/App.jsx](../src/App.jsx). Os caminhos são rotas da interface React dentro do Tauri. As telas consultam o SQLite local.

| Rota | Tela | Comportamento |
| --- | --- | --- |
| `/` | `ClientList` | Lista e busca clientes por nome, CPF ou telefone. |
| `/clientes/novo` | `ClientForm` | Cadastra um cliente. |
| `/clientes/:id` | `ClientDetail` | Exibe dados do cliente e histórico de atendimentos. |
| `/clientes/:id/editar` | `ClientForm` | Edita o cadastro do cliente. |
| `/clientes/:id/atendimentos/novo` | `AtendimentoForm` | Registra um atendimento para o cliente. |
| `/clientes/:id/atendimentos/:atendimentoId` | `AtendimentoForm` | Abre um atendimento existente para consulta e edição. |

`:id` identifica o cliente. `:atendimentoId` identifica o atendimento. Os componentes `Login` e `ProtectedRoute` são legados sem rota ativa. O aplicativo abre diretamente na lista de clientes.
