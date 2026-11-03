import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import ClientList from './pages/ClientList.jsx'
import ClientForm from './pages/ClientForm.jsx'
import ClientDetail from './pages/ClientDetail.jsx'
import AtendimentoForm from './pages/AtendimentoForm.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<ClientList />} />
          <Route path="/clientes/novo" element={<ClientForm />} />
          <Route path="/clientes/:id/editar" element={<ClientForm />} />
          <Route path="/clientes/:id" element={<ClientDetail />} />
          <Route
            path="/clientes/:id/atendimentos/novo"
            element={<AtendimentoForm />}
          />
          <Route
            path="/clientes/:id/atendimentos/:atendimentoId"
            element={<AtendimentoForm />}
          />
        </Routes>
      </main>
      <footer className="text-center text-xs text-gray-400 py-4">
        CrisÓtica · Desenvolvido por <span className="font-medium text-gray-500">Rafael Garcia</span>
      </footer>
    </div>
  )
}