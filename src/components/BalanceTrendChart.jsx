import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, Area, AreaChart,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 text-xs shadow-glass border border-surface-700/50">
      <p className="text-surface-400 font-medium mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-surface-300 capitalize">{entry.dataKey}:</span>
          <span className="text-white font-semibold">₹{entry.value.toLocaleString('en-IN')}</span>
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrendChart({ data }) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-semibold text-white">Balance Trend</h2>
          <p className="text-xs text-surface-500 mt-0.5">Monthly income vs expenses</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-surface-400">
            <span className="w-6 h-0.5 bg-income rounded-full inline-block" /> Income
          </span>
          <span className="flex items-center gap-1.5 text-surface-400">
            <span className="w-6 h-0.5 bg-expense rounded-full inline-block" /> Expense
          </span>
          <span className="flex items-center gap-1.5 text-surface-400">
            <span className="w-6 h-0.5 bg-primary-500 rounded-full inline-block" /> Balance
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a70621" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#c40424" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0609e0" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#1013db" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 11, fill: '#64748b' }} />
          <YAxis
            stroke="#475569"
            tick={{ fontSize: 11, fill: '#64748b' }}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} fill="url(#incomeGrad)" dot={{ r: 3, fill: '#10b981' }} activeDot={{ r: 5 }} />
          <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2} fill="url(#expenseGrad)" dot={{ r: 3, fill: '#f43f5e' }} activeDot={{ r: 5 }} />
          <Area type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={2.5} fill="url(#balanceGrad)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
