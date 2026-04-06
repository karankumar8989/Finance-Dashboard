import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-card p-3 text-xs shadow-glass">
      <p className="font-semibold text-white">{d.icon} {d.name}</p>
      <p className="text-surface-400 mt-1">₹{d.value.toLocaleString('en-IN')}</p>
    </div>
  );
};

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function SpendingDonutChart({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="glass-card p-6">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-white">Spending Breakdown</h2>
        <p className="text-xs text-surface-500 mt-0.5">Expense categories</p>
      </div>

      <div className="flex flex-col xl:flex-row items-center gap-4">
        {/* Chart */}
        <div className="relative shrink-0">
          <ResponsiveContainer width={220} height={220}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                labelLine={false}
                label={renderCustomLabel}
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs text-surface-500">Total</span>
            <span className="text-sm font-bold text-white">₹{(total / 1000).toFixed(1)}k</span>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full space-y-2">
          {data.slice(0, 7).map((d) => (
            <div key={d.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base shrink-0">{d.icon}</span>
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
                <span className="text-xs text-surface-400 truncate">{d.name}</span>
              </div>
              <span className="text-xs font-semibold text-white ml-2 font-mono">
                ₹{d.value.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
