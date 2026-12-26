import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getDb } from '../lib/db.js'
import Loading from '../components/Loading.jsx'
import PrescriptionGrid from '../components/PrescriptionGrid.jsx'
import { EMPTY_PRESCRICAO } from '../lib/utils.js'

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export default function AtendimentoForm() {
  const { id, atendimentoId } = useParams()
  const editando = Boolean(atendimentoId)
  const navigate = useNavigate()

  const [numeroAtendimento, setNumeroAtendimento] = useState('')
  const [dataAtendimento, setDataAtendimento] = useState(todayISO())
  const [longe, setLonge] = useState(EMPTY_PRESCRICAO)
  const [perto, setPerto] = useState(EMPTY_PRESCRICAO)
  const [observacoes, setObservacoes] = useState('')
  const [loading, setLoading] = useState(editando)
  const [salvando, setSalvando] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (editando) fetchAtendimento()
    else sugerirProximoNumero()
  }, [atendimentoId])

  async function sugerirProximoNumero() {
    try {
      const db = await getDb()
      const res = await db.select(
        'SELECT numero_atendimento FROM atendimentos WHERE numero_atendimento IS NOT NULL ORDER BY numero_atendimento DESC LIMIT 1'
      )
      const ultimo = res?.[0]?.numero_atendimento
      setNumeroAtendimento(ultimo ? String(Number(ultimo) + 1) : '1')
    } catch (err) {
      console.error(err)
    }
  }

  async function fetchAtendimento() {
    setLoading(true)
    try {
      const db = await getDb()
      const res = await db.select('SELECT * FROM atendimentos WHERE id = ?', [atendimentoId])
      const data = res[0]
      if (!data) {
        setError('Atendimento não encontrado.')
      } else {
        setNumeroAtendimento(data.numero_atendimento != null ? String(data.numero_atendimento) : '')
        setDataAtendimento(data.data_atendimento || todayISO())
        setLonge(data.longe ? JSON.parse(data.longe) : EMPTY_PRESCRICAO)
        setPerto(data.perto ? JSON.parse(data.perto) : EMPTY_PRESCRICAO)
        setObservacoes(data.observacoes ?? '')
      }
    } catch (err) {
      setError(err.message)
    }
    setLoading(false)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSalvando(true)
    setError(null)

    try {
      const db = await getDb()
      const numAtendimentoVal = numeroAtendimento === '' ? null : Number(numeroAtendimento)
      const longeStr = JSON.stringify(longe)
      const pertoStr = JSON.stringify(perto)

      if (editando) {
        await db.execute(
          `UPDATE atendimentos SET numero_atendimento = ?, data_atendimento = ?, longe = ?, perto = ?, observacoes = ? WHERE id = ?`,
          [numAtendimentoVal, dataAtendimento, longeStr, pertoStr, observacoes, atendimentoId]
        )
      } else {
        await db.execute(
          `INSERT INTO atendimentos (client_id, numero_atendimento, data_atendimento, longe, perto, observacoes) VALUES (?, ?, ?, ?, ?, ?)`,
          [id, numAtendimentoVal, dataAtendimento, longeStr, pertoStr, observacoes]
        )
      }
      navigate(`/clientes/${id}`)
    } catch (err) {
      if (err.message?.includes('UNIQUE')) {
        setError('Já existe um atendimento cadastrado com esse número de talão.')
      } else {
        setError(err.message)
      }
    } finally {
      setSalvando(false)
    }
  }

  if (loading) return <Loading label="Carregando atendimento..." />

  return (
    <div className="max-w-3xl">
      <Link to={`/clientes/${id}`} className="text-sm text-gray-500 hover:text-brand-primary mb-4 inline-block">
        ‹ Voltar para o cliente
      </Link>
      <h1 className="text-xl font-bold text-gray-900 mb-5">
        {editando ? 'Editar atendimento' : 'Novo atendimento'}
      </h1>

      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-4 py-3 mb-4">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="grid gap-5">
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 grid grid-cols-2 sm:flex sm:flex-wrap gap-4">
          <label className="block">
            <span className="block text-xs font-medium text-gray-500 mb-1">Nº do talão</span>
            <input
              type="number"
              min="1"
              value={numeroAtendimento}
              onChange={(e) => setNumeroAtendimento(e.target.value)}
              placeholder="Ex: 1024"
              className="input sm:w-32"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-gray-500 mb-1">Data do atendimento</span>
            <input
              type="date"
              value={dataAtendimento}
              onChange={(e) => setDataAtendimento(e.target.value)}
              className="input"
              required
            />
          </label>
        </div>

        <PrescriptionGrid title="Para longe" value={longe} onChange={setLonge} />
        <PrescriptionGrid title="Para perto" value={perto} onChange={setPerto} />

        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
          <label className="block">
            <span className="block text-xs font-medium text-gray-500 mb-1">Observações</span>
            <textarea
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              rows={4}
              placeholder="Tipo de lente, armação escolhida, recomendações, etc."
              className="input resize-none"
            />
          </label>
        </div>

        <div className="flex justify-end gap-2">
          <Link
            to={`/clientes/${id}`}
            className="px-4 py-2.5 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={salvando}
            className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-brand-primary hover:bg-brand-primaryDark text-white transition-colors disabled:opacity-60"
          >
            {salvando ? 'Salvando...' : 'Salvar atendimento'}
          </button>
        </div>
      </form>
    </div>
  )
}