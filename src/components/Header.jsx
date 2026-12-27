import { Link } from 'react-router-dom'
import glassesIcon from '../assets/oculos.png'
import { brand } from '../config/brand.js'

export default function Header() {
  return (
    <header className="bg-white border-b-4 border-brand-primary shadow-sm sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={glassesIcon} alt="" className="h-8 w-8" width="32" height="32" />
          <span className="font-extrabold text-lg tracking-tight text-gray-900">
            {brand.storeName}
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/clientes/novo"
            className="hidden sm:inline-flex items-center gap-1.5 bg-brand-primary hover:bg-brand-primaryDark text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
          >
            + Novo cliente
          </Link>
        </div>
      </div>
    </header>
  )
}