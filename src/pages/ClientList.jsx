import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getClients } from '../lib/db.js'
import Loading from '../components/Loading.jsx'
import { calcAge } from '../lib/utils.js'

export default function ClientList() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [busca, setBusca] = useState('')

  useEffect(() => {
    fetchClients()
  }, [])

  async function fetchClients() {
    setLoading(true)
    setError(null)
    try {
      const data = await getClients()
      setClients(data ?? [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const filtrados = clients.filter((c) => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return true
    return (
      c.nome?.toLowerCase().includes(termo) ||
      c.cpf?.toLowerCase().includes(termo) ||
      c.telefone?.toLowerCase().includes(termo)
    )
  })

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <h1 className="text-xl font-bold text-gray-900">Clientes</h1>
        <Link
          to="/clientes/novo"
          className="sm:hidden inline-flex justify-center items-center gap-1.5 bg-brand-primary hover:bg-brand-primaryDark text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          + Novo cliente
        </Link>
      </div>

      <input
        type="text"
        placeholder="Buscar por nome, CPF ou telefone..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="w-full border border-gray-200 bg-white rounded-lg px-4 py-2.5 mb-5 shadow-sm focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
      />

      {loading && <Loading label="Carregando clientes..." />}
      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-4 py-3">
          Erro ao carregar clientes: {error}
        </p>
      )}

      {!loading && !error && filtrados.length === 0 && (
        <div className="text-center text-gray-400 py-16">
          <p className="text-sm">
            {clients.length === 0
              ? 'Nenhum cliente cadastrado ainda.'
              : 'Nenhum cliente encontrado para essa busca.'}
          </p>
        </div>
      )}

      <div className="grid gap-3">
        {filtrados.map((c) => (
          <Link
            key={c.id}
            to={`/clientes/${c.id}`}
            className="bg-white border border-gray-100 hover:border-brand-primary rounded-xl px-4 py-3 shadow-sm hover:shadow-md transition-all flex items-center justify-between"
          >
            <div>
              <p className="font-semibold text-gray-900">{c.nome}</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {c.telefone || 'sem telefone'}
                {c.data_nascimento && ` · ${calcAge(c.data_nascimento)} anos`}
                {c.cpf && ` · CPF ${c.cpf}`}
              </p>
            </div>
            <span className="text-brand-primary text-lg">›</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
