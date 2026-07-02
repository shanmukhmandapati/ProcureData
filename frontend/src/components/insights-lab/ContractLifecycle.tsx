import { Link2, AlertTriangle, Clock } from 'lucide-react'
import { cn } from '../../lib/utils'
import { useContracts } from '../../hooks/useInsights'
import { SEED_CONTRACTS } from '../../lib/seed-data'
import type { Contract, ContractStatus, RenewalAlert } from '../../lib/types'

function StatusChip({ status }: { status: ContractStatus }) {
  const styles: Record<ContractStatus, string> = {
    active: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800',
    expiring: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800',
    expired: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800',
    draft: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800',
    terminated: 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800',
  }
  return (
    <span className={cn('text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border', styles[status])}>
      {status}
    </span>
  )
}

function RenewalChip({ alert }: { alert: RenewalAlert }) {
  if (alert === 'none') return null

  const styles: Record<RenewalAlert, { cls: string; label: string }> = {
    '3-month': { cls: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800', label: '3 mo' },
    '6-month': { cls: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800', label: '6 mo' },
    '12-month': { cls: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800', label: '12 mo' },
    expired: { cls: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800', label: 'Expired' },
    none: { cls: '', label: '' },
  }

  const s = styles[alert]
  return (
    <span className={cn('flex items-center gap-1 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border', s.cls)}>
      <Clock size={9} />
      {s.label}
    </span>
  )
}

function VarianceCell({ pct }: { pct: number }) {
  if (pct === 0) {
    return <span className="text-xs text-[var(--text-subtle)] tabular-nums">—</span>
  }
  const isHigh = pct >= 10
  const isMedium = pct >= 5
  return (
    <span className={cn(
      'text-xs font-semibold tabular-nums',
      isHigh ? 'text-red-600 dark:text-red-400' : isMedium ? 'text-amber-600 dark:text-amber-400' : 'text-[var(--text-muted)]'
    )}>
      +{pct.toFixed(1)}%
    </span>
  )
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function ContractLifecycle() {
  const { data: contracts } = useContracts()
  const displayContracts = contracts ?? SEED_CONTRACTS

  const stats = {
    active: displayContracts.filter((c) => c.status === 'active').length,
    expiring: displayContracts.filter((c) => c.status === 'expiring' || c.renewalAlert === '3-month').length,
    expired: displayContracts.filter((c) => c.status === 'expired' || c.renewalAlert === 'expired').length,
    totalValue: displayContracts.reduce((sum, c) => sum + c.value, 0),
  }

  return (
    <div className="h-full overflow-y-auto bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-h1 text-[var(--text)]">Contract Lifecycle</h1>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">{displayContracts.length} contracts · ${(stats.totalValue / 1_000_000).toFixed(0)}M total value</p>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Active', value: stats.active, color: 'text-green-600 dark:text-green-400' },
            { label: 'Expiring Soon', value: stats.expiring, color: 'text-amber-600 dark:text-amber-400' },
            { label: 'Expired', value: stats.expired, color: 'text-red-600 dark:text-red-400' },
            { label: 'Total Value', value: `$${(stats.totalValue / 1_000_000).toFixed(1)}M`, color: 'text-[var(--brand-blue)]' },
          ].map((stat) => (
            <div key={stat.label} className="card p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-2">{stat.label}</p>
              <p className={cn('text-2xl font-semibold tabular-nums', stat.color)}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Alerts */}
        {(stats.expiring > 0 || stats.expired > 0) && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50/60 dark:bg-red-900/10 border border-red-200 dark:border-red-800/50 mb-5">
            <AlertTriangle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-800 dark:text-red-300">Renewal action required</p>
              <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">
                {stats.expiring} contracts expiring within 6 months. The Westcon-Comstor EMEA contract has already expired with an 18.3% off-contract variance.
              </p>
            </div>
          </div>
        )}

        {/* Contract register table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg)]">
                  {[
                    'Supplier', 'Title', 'Value', 'Region', 'Status', 'Start Date',
                    'End Date', 'Renewal Alert', 'Off-Contract', 'Co-term'
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wide whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {displayContracts.map((contract: Contract) => {
                  const hasCotermPartner = contract.coterm
                    ? displayContracts.find((c) => c.id === contract.coterm)
                    : null
                  return (
                    <tr
                      key={contract.id}
                      className={cn(
                        'border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg)] transition-colors',
                        (contract.status === 'expired' || contract.renewalAlert === 'expired') && 'bg-red-50/20 dark:bg-red-900/5'
                      )}
                    >
                      <td className="px-4 py-3 font-medium text-[var(--text)] whitespace-nowrap">
                        {contract.supplier}
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)] max-w-[200px]">
                        <span className="truncate block" title={contract.title}>{contract.title}</span>
                      </td>
                      <td className="px-4 py-3 tabular-nums font-semibold text-[var(--text)] whitespace-nowrap">
                        ${(contract.value / 1_000_000).toFixed(1)}M
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)] whitespace-nowrap">{contract.region}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <StatusChip status={contract.status} />
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)] whitespace-nowrap tabular-nums text-xs">
                        {formatDate(contract.startDate)}
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)] whitespace-nowrap tabular-nums text-xs">
                        {formatDate(contract.endDate)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <RenewalChip alert={contract.renewalAlert} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <VarianceCell pct={contract.offContractVariance} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {hasCotermPartner ? (
                          <div className="flex items-center gap-1 text-[10px] text-[var(--brand-blue)]">
                            <Link2 size={12} />
                            <span>{hasCotermPartner.region}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-[var(--text-subtle)]">—</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
