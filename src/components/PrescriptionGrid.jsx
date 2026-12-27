const CAMPOS = [
  { key: 'esf', label: 'Esf.' },
  { key: 'cil', label: 'Cil.' },
  { key: 'eixo', label: 'Eixo' },
  { key: 'prisma', label: 'Prisma' },
  { key: 'dnp', label: 'DNP' },
  { key: 'alt', label: 'Alt.' },
]

// value = { od: {esf,cil,eixo,prisma,dnp,alt}, oe: {...} }
export default function PrescriptionGrid({ title, value, onChange }) {
  function handleChange(olho, campo, novoValor) {
    onChange({
      ...value,
      [olho]: { ...value[olho], [campo]: novoValor },
    })
  }

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <div className="bg-brand-primaryLight px-4 py-2 border-b border-gray-200">
        <h4 className="font-semibold text-brand-primaryDark text-sm">{title}</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[420px]">
          <thead>
            <tr className="bg-gray-50 text-gray-500">
              <th className="text-left font-medium px-3 py-2 w-16"></th>
              {CAMPOS.map((c) => (
                <th key={c.key} className="text-center font-medium px-2 py-2">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {['od', 'oe'].map((olho) => (
              <tr key={olho} className="border-t border-gray-100">
                <td className="px-3 py-2 font-semibold text-gray-700">
                  {olho === 'od' ? 'OD' : 'OE'}
                </td>
                {CAMPOS.map((c) => (
                  <td key={c.key} className="px-1.5 py-1.5">
                    <input
                      type="text"
                      value={value[olho]?.[c.key] ?? ''}
                      onChange={(e) => handleChange(olho, c.key, e.target.value)}
                      className="w-full text-center border border-gray-200 rounded-md px-1 py-1.5 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
