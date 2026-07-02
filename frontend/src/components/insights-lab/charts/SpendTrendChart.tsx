import {
  ComposedChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import type { MonthlySpend } from '../../../lib/types'

interface SpendTrendChartProps {
  data: MonthlySpend[]
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
  label?: string
}) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card p-3 text-xs">
      <p className="font-semibold text-[var(--text)] mb-2">{label} 2024</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-[var(--text-muted)]">{entry.name}:</span>
          <span className="font-semibold tabular-nums text-[var(--text)]">${entry.value.toFixed(1)}M</span>
        </div>
      ))}
    </div>
  )
}

export function SpendTrendChart({ data }: SpendTrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <ComposedChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="poGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0072CE" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#0072CE" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="invoicedGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00B8D4" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#00B8D4" stopOpacity={0} />
          </linearGradient>
        </defs>

        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--border)"
          vertical={false}
        />

        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: 'var(--text-muted)', fontFamily: 'Inter' }}
          axisLine={false}
          tickLine={false}
          dy={8}
        />

        <YAxis
          tick={{ fontSize: 11, fill: 'var(--text-muted)', fontFamily: 'Inter' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v: number) => `$${v}M`}
          width={48}
        />

        <Tooltip content={<CustomTooltip />} />

        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
          formatter={(value: string) => (
            <span style={{ color: 'var(--text-muted)', fontFamily: 'Inter' }}>{value}</span>
          )}
        />

        <Area
          type="monotone"
          dataKey="po"
          name="PO Spend"
          stroke="#0072CE"
          strokeWidth={2}
          fill="url(#poGradient)"
          dot={false}
          activeDot={{ r: 4, fill: '#0072CE' }}
        />

        <Area
          type="monotone"
          dataKey="invoiced"
          name="Invoiced Spend"
          stroke="#00B8D4"
          strokeWidth={2}
          fill="url(#invoicedGradient)"
          dot={false}
          activeDot={{ r: 4, fill: '#00B8D4' }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
