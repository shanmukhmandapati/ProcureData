import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'
import { cn } from '../../lib/utils'
import type { InlineVizData } from '../../lib/types'

interface InlineVizProps {
  viz: InlineVizData
  className?: string
}

export function InlineViz({ viz, className }: InlineVizProps) {
  if (viz.type === 'none') return null

  return (
    <div className={cn('rounded-xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden', className)}>
      {viz.title && (
        <div className="px-4 py-2.5 border-b border-[var(--border)]">
          <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">{viz.title}</p>
        </div>
      )}

      {viz.type === 'bar-list' && viz.barList && (
        <BarListViz items={viz.barList} />
      )}

      {viz.type === 'table' && viz.table && (
        <TableViz columns={viz.table.columns} rows={viz.table.rows} />
      )}

      {viz.type === 'trend-line' && viz.sparkline && (
        <SparklineViz data={viz.sparkline} />
      )}
    </div>
  )
}

function BarListViz({ items }: { items: NonNullable<InlineVizData['barList']> }) {
  const max = Math.max(...items.map((i) => i.value))

  return (
    <div className="p-4 space-y-2.5">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-3">
          <div className="w-5 text-xs font-medium text-[var(--text-subtle)] text-right tabular-nums">
            {idx + 1}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-medium text-[var(--text)] truncate">{item.label}</span>
              <span className="text-xs font-semibold text-[var(--brand-blue)] tabular-nums flex-shrink-0">{item.formatted}</span>
            </div>
            <div className="h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--brand-blue)] to-[var(--accent-cyan)]"
                style={{ width: `${(item.value / max) * 100}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function TableViz({
  columns,
  rows,
}: {
  columns: NonNullable<InlineVizData['table']>['columns']
  rows: NonNullable<InlineVizData['table']>['rows']
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-[var(--border)]">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'px-4 py-2 font-semibold text-[var(--text-muted)] uppercase tracking-wide text-[10px]',
                  col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                )}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={idx}
              className={cn(
                'border-b border-[var(--border)] last:border-0',
                idx % 2 === 0 ? 'bg-transparent' : 'bg-[var(--surface)]'
              )}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn(
                    'px-4 py-2 text-[var(--text)] tabular-nums',
                    col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                  )}
                >
                  {String(row[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function SparklineViz({ data }: { data: NonNullable<InlineVizData['sparkline']> }) {
  return (
    <div className="p-4 h-24">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="value"
            stroke="#0072CE"
            strokeWidth={2}
            dot={false}
          />
          <XAxis dataKey="month" hide />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              fontSize: 11,
            }}
            formatter={(v: number) => [`$${v}M`, 'Spend']}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
