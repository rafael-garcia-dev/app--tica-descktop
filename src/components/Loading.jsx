export default function Loading({ label = 'Carregando...' }) {
  return (
    <div className="flex items-center justify-center py-16 text-gray-400 gap-2">
      <span className="w-5 h-5 border-2 border-brand-primary border-t-transparent rounded-full animate-spin" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
