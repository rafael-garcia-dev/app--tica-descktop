import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getDb } from '../lib/db.js'
import Loading from '../components/Loading.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import { formatDateBR, calcAge, whatsappLink } from '../lib/utils.js'

export default function ClientDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [client, setClient] = useState(null)
  const [atendimentos, setAtendimentos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmAtendimento, setConfirmAtendimento] = useState(null)

  useEffect(() => {
    fetchAll()
  }, [id])

  async function fetchAll() {
    setLoading(true)
    setError(null)
    try {
      const db = await getDb()
      const clientRes = await db.select('SELECT * FROM clients WHERE id = ?', [id])
      const clientData = clientRes[0]

      if (!clientData) {
        setError('Cliente não encontrado.')
      } else {
        setClient(clientData)
        const atendData = await db.select(
          'SELECT * FROM atendimentos WHERE client_id = ? ORDER BY numero_atendimento DESC, data_atendimento DESC',
          [id]
        )
        setAtendimentos(atendData ?? [])
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function excluirCliente() {
    try {
      const db = await getDb()
      await db.execute('DELETE FROM atendimentos WHERE client_id = ?', [id])
      await db.execute('DELETE FROM clients WHERE id = ?', [id])
      navigate('/')
    } catch (err) {
      alert('Erro ao excluir cliente: ' + err.message)
    }
  }

  async function excluirAtendimento(atendimentoId) {
    try {
      const db = await getDb()
      await db.execute('DELETE FROM atendimentos WHERE id = ?', [atendimentoId])
      setConfirmAtendimento(null)
      fetchAll()
    } catch (err) {
      alert('Erro ao excluir atendimento: ' + err.message)
    }
  }

  if (loading) return <Loading label="Carregando cliente..." />
  if (error) return <p className="text-red-600 text-sm">{error}</p>
  if (!client) return null

  return (
    <div>
      <Link to="/" className="text-sm text-gray-500 hover:text-brand-primary mb-4 inline-block">
        ‹ Todos os clientes
      </Link>

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 mb-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{client.nome}</h1>
            <p className="text-sm text-gray-500 mt-1">
              {client.data_nascimento &&
                `${formatDateBR(client.data_nascimento)} · ${calcAge(client.data_nascimento)} anos`}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Link
              to={`/clientes/${id}/editar`}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-brand-primary hover:text-brand-primary transition-colors"
            >
              Editar
            </Link>
            <button
              onClick={() => setConfirmOpen(true)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-red-400 hover:text-red-600 transition-colors"
            >
              Excluir
            </button>
          </div>
        </div>

        <dl className="grid sm:grid-cols-2 gap-3 mt-4 text-sm">
          <Info label="CPF" value={client.cpf} />
          <Info
            label="Telefone / WhatsApp"
            value={
              client.telefone ? (
                <a
                  href={whatsappLink(client.telefone)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-primary hover:underline"
                >
                  {client.telefone}
                </a>
              ) : null
            }
          />
          <Info label="Endereço" value={client.endereco} full />
          <Info label="Observações" value={client.observacoes} full />
        </dl>
      </div>

      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-gray-900">Atendimentos</h2>
        <Link
          to={`/clientes/${id}/atendimentos/novo`}
          className="text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primaryDark px-4 py-2 rounded-lg transition-colors"
        >
          + Novo atendimento
        </Link>
      </div>

      {atendimentos.length === 0 && (
        <p className="text-sm text-gray-400 py-8 text-center">
          Nenhum atendimento registrado ainda.
        </p>
      )}

      <div className="grid gap-3">
        {atendimentos.map((a) => (
          <div
            key={a.id}
            className="bg-white border border-gray-100 rounded-xl shadow-sm p-4 flex items-center justify-between gap-3"
          >
            <Link to={`/clientes/${id}/atendimentos/${a.id}`} className="flex-1">
              <p className="font-semibold text-gray-900 text-sm">
                {a.numero_atendimento != null && (
                  <span className="text-brand-primary">Nº {a.numero_atendimento} · </span>
                )}
                {formatDateBR(a.data_atendimento)}
              </p>
              {a.observacoes && (
                <p className="text-xs text-gray-500 mt-1 line-clamp-1">{a.observacoes}</p>
              )}
            </Link>
            <div className="flex gap-2 shrink-0">
              <Link
                to={`/clientes/${id}/atendimentos/${a.id}`}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-brand-primary hover:text-brand-primary transition-colors"
              >
                Ver / editar
              </Link>
              <button
                onClick={() => setConfirmAtendimento(a.id)}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-red-400 hover:text-red-600 transition-colors"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Excluir cliente"
        message="Isso excluirá o cliente e todo o histórico de atendimentos. Essa ação não pode ser desfeita."
        confirmLabel="Excluir"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={excluirCliente}
      />
      <ConfirmDialog
        open={Boolean(confirmAtendimento)}
        title="Excluir atendimento"
        message="Essa ação não pode ser desfeita."
        confirmLabel="Excluir"
        onCancel={() => setConfirmAtendimento(null)}
        onConfirm={() => excluirAtendimento(confirmAtendimento)}
      />
    </div>
  )
}

function Info({ label, value, full }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <dt className="text-xs text-gray-400">{label}</dt>
      <dd className="text-gray-800 mt-0.5">{value || '—'}</dd>
    </div>
  )
}