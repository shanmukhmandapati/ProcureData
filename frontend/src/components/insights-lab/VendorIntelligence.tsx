import { useState, useMemo } from 'react'
import { Search, X, AlertTriangle, ChevronUp, ChevronDown, Link2, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'
import { useSuppliers } from '../../hooks/useInsights'
import { SEED_SUPPLIERS } from '../../lib/seed-data'
import type { Supplier, RiskLevel, ESGTier, SupplierStatus } from '../../lib/types'

type SortKey = 'name' | 'spend' | 'pos' | 'risk'
type SortDir = 'asc' | 'desc'

const RISK_STYLES: Record<RiskLevel, string> = {
  low: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800',
  medium: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800',
  high: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800',
}

const ESG_STYLES: Record<ESGTier, string> = {
  green: 'bg-green-500',
  amber: 'bg-amber-500',
  red: 'bg-red-500',
}

const STATUS_STYLES: Record<SupplierStatus, string> = {
  approved: 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  'under-review': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  suspended: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400',
  pending: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
}

function StatusBadge({ status }: { status: SupplierStatus }) {
  return (
    <span className={cn('text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full', STATUS_STYLES[status])}>
      {status.replace('-', ' ')}
    </span>
  )
}

function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span className={cn('text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border', RISK_STYLES[level])}>
      {level}
    </span>
  )
}

function ESGDot({ tier }: { tier: ESGTier }) {
  return (
    <div className="flex items-center gap-1">
      <span className={cn('w-2 h-2 rounded-full', ESG_STYLES[tier])} />
      <span className="text-xs text-[var(--text-muted)] capitalize">{tier}</span>
    </div>
  )
}

function SupplierDetailPanel({
  supplier,
  onClose,
  allSuppliers,
}: {
  supplier: Supplier
  onClose: () => void
  allSuppliers: Supplier[]
}) {
  const parent = supplier.parent ? allSuppliers.find((s) => s.id === supplier.parent) : null
  const children = allSuppliers.filter((s) => s.parent === supplier.id)

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="w-96 flex-shrink-0 border-l border-[var(--border)] bg-[var(--surface)] overflow-y-auto"
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <h2 className="text-sm font-semibold text-[var(--text)] leading-snug">{supplier.name}</h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">{supplier.category} · {supplier.region}</p>
          </div>
          <button
            onClick={onClose}
            className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors flex-shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* Duplicate warning */}
        {supplier.duplicateFlag && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/50 mb-4">
            <AlertTriangle size={14} className="text-amber-600 flex-shrink-0" />
            <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">
              Potential duplicate vendor entity detected
            </p>
          </div>
        )}

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            { label: 'Total Spend', value: `$${(supplier.spend / 1_000_000).toFixed(1)}M`, highlight: true },
            { label: 'Purchase Orders', value: supplier.pos.toLocaleString(), highlight: false },
            { label: 'Contracts', value: supplier.contracts, highlight: false },
            { label: 'Region', value: supplier.region, highlight: false },
          ].map((m) => (
            <div key={m.label} className="p-3 rounded-lg bg-[var(--bg)]">
              <p className="text-[10px] uppercase tracking-wide font-semibold text-[var(--text-subtle)] mb-1">{m.label}</p>
              <p className={cn('text-sm font-semibold tabular-nums', m.highlight ? 'text-[var(--brand-blue)]' : 'text-[var(--text)]')}>
                {String(m.value)}
              </p>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div className="space-y-3 mb-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[var(--text-muted)]">Status</span>
            <StatusBadge status={supplier.status} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-[var(--text-muted)]">Risk Level</span>
            <RiskBadge level={supplier.risk} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-[var(--text-muted)]">ESG Tier</span>
            <ESGDot tier={supplier.esg} />
          </div>
        </div>

        {/* Parent-child hierarchy */}
        {(parent || children.length > 0) && (
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-subtle)] mb-2">
              Entity Hierarchy
            </p>
            <div className="space-y-2">
              {parent && (
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)]">
                  <Link2 size={12} className="text-[var(--text-muted)]" />
                  <div>
                    <p className="text-[10px] text-[var(--text-subtle)]">Parent entity</p>
                    <p className="text-xs font-medium text-[var(--text)]">{parent.name}</p>
                  </div>
                </div>
              )}
              {children.map((child) => (
                <div key={child.id} className="flex items-center gap-2 p-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)]">
                  <ExternalLink size={12} className="text-[var(--text-muted)]" />
                  <div>
                    <p className="text-[10px] text-[var(--text-subtle)]">Child entity · {child.region}</p>
                    <p className="text-xs font-medium text-[var(--text)]">{child.name}</p>
                    <p className="text-[10px] text-[var(--text-muted)] tabular-nums">${(child.spend / 1_000_000).toFixed(1)}M</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function VendorIntelligence() {
  const { data: suppliers } = useSuppliers()
  const allSuppliers = suppliers ?? SEED_SUPPLIERS

  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('spend')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [selected, setSelected] = useState<Supplier | null>(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    const result = allSuppliers.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q)
    )
    return result.sort((a, b) => {
      let va: string | number = a[sortKey]
      let vb: string | number = b[sortKey]
      if (sortKey === 'risk') {
        const order = { low: 0, medium: 1, high: 2 }
        va = order[a.risk]
        vb = order[b.risk]
      }
      if (typeof va === 'string' && typeof vb === 'string') {
        return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va)
      }
      return sortDir === 'asc' ? Number(va) - Number(vb) : Number(vb) - Number(va)
    })
  }, [allSuppliers, search, sortKey, sortDir])

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sortKey !== k) return <ChevronUp size={12} className="opacity-30" />
    return sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
  }

  return (
    <div className="h-full flex overflow-hidden bg-[var(--bg)]">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-full px-6 py-6">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-h1 text-[var(--text)]">Vendor Intelligence</h1>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">{allSuppliers.length} suppliers · {allSuppliers.filter(s => s.status === 'approved').length} approved</p>
            </div>

            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-subtle)]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search suppliers…"
                className="pl-8 pr-3 py-2 text-sm bg-[var(--surface)] border border-[var(--border)] rounded-lg text-[var(--text)] placeholder:text-[var(--text-subtle)] outline-none focus:border-[var(--brand-blue)] transition-colors w-60"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-subtle)] hover:text-[var(--text)]"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--bg)]">
                    {[
                      { key: 'name', label: 'Supplier' },
                      { key: null, label: 'Category' },
                      { key: 'spend', label: 'Spend' },
                      { key: 'pos', label: 'POs' },
                      { key: null, label: 'Region' },
                      { key: null, label: 'Status' },
                      { key: 'risk', label: 'Risk' },
                      { key: null, label: 'ESG' },
                    ].map((col) => (
                      <th
                        key={col.label}
                        onClick={col.key ? () => handleSort(col.key as SortKey) : undefined}
                        className={cn(
                          'px-4 py-3 text-left text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wide whitespace-nowrap',
                          col.key && 'cursor-pointer hover:text-[var(--text)] select-none'
                        )}
                      >
                        <div className="flex items-center gap-1">
                          {col.label}
                          {col.key && <SortIcon k={col.key as SortKey} />}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((supplier) => (
                    <tr
                      key={supplier.id}
                      onClick={() => setSelected(supplier.id === selected?.id ? null : supplier)}
                      className={cn(
                        'border-b border-[var(--border)] last:border-0 cursor-pointer transition-colors',
                        selected?.id === supplier.id
                          ? 'bg-blue-50/60 dark:bg-blue-900/10'
                          : 'hover:bg-[var(--bg)]'
                      )}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-[var(--text)]">{supplier.name}</span>
                          {supplier.duplicateFlag && (
                            <span title="Potential duplicate">
                              <AlertTriangle size={13} className="text-amber-500" />
                            </span>
                          )}
                          {supplier.parent && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg)] text-[var(--text-subtle)] border border-[var(--border)]">
                              Child
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">{supplier.category}</td>
                      <td className="px-4 py-3 tabular-nums font-semibold text-[var(--text)]">
                        ${(supplier.spend / 1_000_000).toFixed(1)}M
                      </td>
                      <td className="px-4 py-3 tabular-nums text-[var(--text-muted)]">
                        {supplier.pos.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">{supplier.region}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={supplier.status} />
                      </td>
                      <td className="px-4 py-3">
                        <RiskBadge level={supplier.risk} />
                      </td>
                      <td className="px-4 py-3">
                        <ESGDot tier={supplier.esg} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filtered.length === 0 && (
              <div className="px-4 py-12 text-center text-sm text-[var(--text-muted)]">
                No suppliers match "{search}"
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <SupplierDetailPanel
            supplier={selected}
            onClose={() => setSelected(null)}
            allSuppliers={allSuppliers}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
