import { formatCurrency } from '@/utils'
import { Card } from '@/components/ui'

interface CostSummaryProps {
  grandTotal: number
}

export function CostSummary({ grandTotal }: CostSummaryProps) {
  return (
    <Card
      padding="lg"
      className="border-teal-200 bg-teal-50/50"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Estimated total (national average)
        </span>
        <span
          className="text-2xl font-semibold text-teal-700 sm:text-3xl"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {formatCurrency(grandTotal)}
        </span>
      </div>
    </Card>
  )
}
