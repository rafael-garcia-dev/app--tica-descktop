import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'
import glassesIcon from '../assets/oculos.png'
import { brand } from '../config/brand.js'

export default function Login() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [error, setError] = useState(null)
  const [entrando, setEntrando] = useState(false)

  if (user) return <Navigate to={location.state?.from?.pathname ?? '/'} replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setEntrando(true)
    setError(null)
    const { error } = await signIn(email, senha)
    setEntrando(false)
    if (error) {
      setError('E-mail ou senha inválidos.')
      return
    }
    navigate(location.state?.from?.pathname ?? '/', { replace: true })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 w-full max-w-sm"
      >
        <div className="flex items-center gap-2 justify-center mb-6">
          <img src={glassesIcon} alt="" className="h-8 w-8" width="32" height="32" />
          <span className="font-extrabold text-lg text-gray-900">
            {brand.storeName}
          </span>
        </div>

        {error && (
          <p className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-4 py-2.5 mb-4">
            {error}
          </p>
        )}

        <label className="block mb-3">
          <span className="block text-xs font-medium text-gray-500 mb-1">E-mail</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            required
            autoFocus
          />
        </label>

        <label className="block mb-5">
          <span className="block text-xs font-medium text-gray-500 mb-1">Senha</span>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="input"
            required
          />
        </label>

        <button
          type="submit"
          disabled={entrando}
          className="w-full py-2.5 text-sm font-semibold rounded-lg bg-brand-primary hover:bg-brand-primaryDark text-white transition-colors disabled:opacity-60"
        >
          {entrando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}
