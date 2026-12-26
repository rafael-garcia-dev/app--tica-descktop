import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { getDb } from '../lib/db.js'
import Loading from '../components/Loading.jsx'
import { maskCPF, maskPhone } from '../lib/utils.js'

const EMPTY = {
  nome: '',
  data_nascimento: '',
  endereco: '',
  telefone: '',
  cpf: '',
  observacoes: '',
}

export default function ClientForm() {
  const { id } = useParams()
  const editando = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(editando)
  const [salvando, setSalvando] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (editando) fetchClient()
  }, [id])

  async function fetchClient() {
    setLoading(true)
    try {
      const db = await getDb()
      const res = await db.select('SELECT * FROM clients WHERE id = ?', [id])
      const data = res[0]
      if (!data) {
        setError('Cliente não encontrado.')
      } else {
        setForm({
          nome: data.nome ?? '',
          data_nascimento: data.data_nascimento ?? '',
          endereco: data.endereco ?? '',
          telefone: data.telefone ?? '',
          cpf: data.cpf ?? '',
          observacoes: data.observacoes ?? '',
        })
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function set(campo, valor) {
    setForm((f) => ({ ...f, [campo]: valor }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.nome.trim()) {
      setError('O nome é obrigatório.')
      return
    }
    setSalvando(true)
    setError(null)

    try {
      const db = await getDb()
      const cpfVal = form.cpf || null
      const dtNascVal = form.data_nascimento || null
      const endVal = form.endereco || null
      const telVal = form.telefone || null
      const obsVal = form.observacoes || null

      let targetId = id

      if (editando) {
        await db.execute(
          `UPDATE clients SET nome = ?, data_nascimento = ?, endereco = ?, telefone = ?, cpf = ?, observacoes = ? WHERE id = ?`,
          [form.nome, dtNascVal, endVal, telVal, cpfVal, obsVal, id]
        )
      } else {
        const res = await db.execute(
          `INSERT INTO clients (nome, data_nascimento, endereco, telefone, cpf, observacoes) VALUES (?, ?, ?, ?, ?, ?)`,
          [form.nome, dtNascVal, endVal, telVal, cpfVal, obsVal]
        )
        targetId = res.lastInsertId
      }

      navigate(editando ? `/clientes/${id}` : `/clientes/${targetId}`)
    } catch (err) {
      if (err.message?.includes('UNIQUE')) {
        setError('Já existe um cliente cadastrado com esse CPF.')
      } else {
        setError(err.message)
      }
    } finally {
      setSalvando(false)
    }
  }

  if (loading) return <Loading label="Carregando cliente..." />

  return (
    <div className="max-w-2xl">
      <Link to={editando ? `/clientes/${id}` : '/'} className="text-sm text-gray-500 hover:text-brand-primary mb-4 inline-block">
        ‹ Voltar
      </Link>
      <h1 className="text-xl font-bold text-gray-900 mb-5">
        {editando ? 'Editar cliente' : 'Novo cliente'}
      </h1>

      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-4 py-3 mb-4">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 grid gap-4">
        <Campo label="Nome completo *">
          <input
            type="text"
            value={form.nome}
            onChange={(e) => set('nome', e.target.value)}
            className="input"
            required
          />
        </Campo>

        <div className="grid sm:grid-cols-2 gap-4">
          <Campo label="Data de nascimento">
            <input
              type="date"
              value={form.data_nascimento}
              onChange={(e) => set('data_nascimento', e.target.value)}
              className="input"
            />
          </Campo>
          <Campo label="CPF">
            <input
              type="text"
              value={form.cpf}
              onChange={(e) => set('cpf', maskCPF(e.target.value))}
              placeholder="000.000.000-00"
              className="input"
            />
          </Campo>
        </div>

        <Campo label="Telefone (WhatsApp)">
          <input
            type="text"
            value={form.telefone}
            onChange={(e) => set('telefone', maskPhone(e.target.value))}
            placeholder="(00) 00000-0000"
            className="input"
          />
        </Campo>

        <Campo label="Endereço">
          <input
            type="text"
            value={form.endereco}
            onChange={(e) => set('endereco', e.target.value)}
            className="input"
          />
        </Campo>

        <Campo label="Observações gerais">
          <textarea
            value={form.observacoes}
            onChange={(e) => set('observacoes', e.target.value)}
            rows={3}
            className="input resize-none"
          />
        </Campo>

        <div className="flex justify-end gap-2 pt-2">
          <Link
            to={editando ? `/clientes/${id}` : '/'}
            className="px-4 py-2.5 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={salvando}
            className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-brand-primary hover:bg-brand-primaryDark text-white transition-colors disabled:opacity-60"
          >
            {salvando ? 'Salvando...' : 'Salvar cliente'}
          </button>
        </div>
      </form>
    </div>
  )
}

function Campo({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-gray-500 mb-1">{label}</span>
      {children}
    </label>
  )
}