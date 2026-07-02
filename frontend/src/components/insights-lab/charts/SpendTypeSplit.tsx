import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { SpendTypeSplit as SpendTypeSplitType } from '../../../lib/types'

interface SpendTypeSplitProps {
  data: SpendTypeSplitType[]
  total: string
}

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload: SpendTypeSplitType }>
}) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="card p-3 text-xs">
      <p className="font-semibold text-[var(--text)] mb-1">{d.name}</p>
      <p className="text-[var(--text-muted)]">
        ${(d.value / 1_000_000).toFixed(1)}M
        <span className="ml-2 font-semibold text-[var(--text)] tabular-nums">{d.pct}%</span>
      </p>
    </div>
  )
}

const CustomLabel = ({
  cx,
  cy,
  total,
}: {
  cx?: number
  cy?: number
  total: string
}) => {
  if (!cx || !cy) return null
  return (
    <g>
      <text
        x={cx}
        y={cy - 8}
        textAnchor="middle"
        className="fill-[var(--text)] font-semibold"
        style={{ fontSize: 18, fontFamily: 'Inter', fontVariantNumeric: 'tabular-nums' }}
      >
        {total}
      </text>
      <text
        x={cx}
        y={cy + 12}
        textAnchor="middle"
        style={{ fontSize: 11, fontFamily: 'Inter', fill: 'var(--text-muted)' }}
      >
        Total Spend
      </text>
    </g>
  )
}

export function SpendTypeSplit({ data, total }: SpendTypeSplitProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={3}
          dataKey="value"
          labelLine={false}
          label={<CustomLabel total={total} cx={undefined} cy={undefined} />}
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.color}
              stroke="transparent"
            />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          formatter={(value: string) => (
            <span style={{ color: 'var(--text-muted)', fontFamily: 'Inter' }}>
              {value}
            </span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
