import type { MaterialLineWithCost } from '@/types'
import { formatCurrency, formatQuantity } from '@/utils'

interface MaterialsTableProps {
  materials: MaterialLineWithCost[]
}

export function MaterialsTable({ materials }: MaterialsTableProps) {
  if (!materials.length) {
    return (
      <div className="rounded-lg bg-slate-50 py-12 text-center">
        <p className="text-slate-500">No materials in this takeoff.</p>
        <p className="mt-2 text-sm text-slate-500">
          Try uploading a different plan or a clearer image.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-2 border-slate-200 bg-slate-50">
            <th className="py-3.5 pl-1 pr-4 font-semibold text-slate-800">
              Material
            </th>
            <th className="py-3.5 pr-4 font-semibold text-slate-800">
              Quantity
            </th>
            <th className="py-3.5 pr-4 font-semibold text-slate-800">
              Unit price
            </th>
            <th className="py-3.5 font-semibold text-slate-800 text-right">
              Line total
            </th>
          </tr>
        </thead>
        <tbody>
          {materials.map((row, i) => (
            <tr
              key={i}
              className={`border-b border-slate-100 last:border-0 ${
                i % 2 === 1 ? 'bg-slate-50/50' : ''
              }`}
            >
              <td className="py-3.5 pl-1 pr-4 font-medium text-slate-900">
                {row.name}
              </td>
              <td className="py-3.5 pr-4 text-slate-600">
                {formatQuantity(row.quantity, row.unit)}
              </td>
              <td className="py-3.5 pr-4 text-slate-600">
                {formatCurrency(row.unitPrice)}
              </td>
              <td className="py-3.5 text-right font-medium text-slate-900">
                {formatCurrency(row.lineTotal)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
