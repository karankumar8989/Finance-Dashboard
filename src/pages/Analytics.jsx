import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis,
} from 'recharts';
import useStore from '../store/useStore';
import { getMonthlyTrend, getCategoryBreakdown } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 text-xs shadow-glass">
      <p className="text-surface-400 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.fill }} className="font-semibold">
          {p.dataKey}: ₹{p.value?.toLocaleString('en-IN')}
        </p>
      ))}
    </div>
  );
};

export default function Analytics() {
  const { transactions } = useStore();
  const monthlyData = getMonthlyTrend(transactions);
  const categoryData = getCategoryBreakdown(transactions);

  // Radar data: top 6 categories
  const radarData = categoryData.slice(0, 6).map((c) => ({
    category: c.name.split(' ')[0],
    amount: c.value,
  }));

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-white">Analytics</h2>
        <p className="text-sm text-surface-500 mt-0.5">Deep dive into your financial patterns</p>
      </div>

      {/* Monthly Bar Chart */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
        <h3 className="text-base font-semibold text-white mb-4">Monthly Income vs Expenses</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
            <Bar dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Category bar */}
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
          <h3 className="text-base font-semibold text-white mb-4">Top Spending Categories</h3>
          <div className="space-y-3">
            {categoryData.slice(0, 8).map((c) => {
              const maxVal = categoryData[0]?.value || 1;
              const pct = Math.round((c.value / maxVal) * 100);
              return (
                <div key={c.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-surface-300 flex items-center gap-1.5">{c.icon} {c.name}</span>
                    <span className="text-white font-semibold font-mono">₹{c.value.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full h-2 bg-surface-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: c.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Radar */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} className="glass-card p-6">
          <h3 className="text-base font-semibold text-white mb-4">Spending Radar</h3>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1e293b" />
              <PolarAngleAxis dataKey="category" tick={{ fill: '#64748b', fontSize: 11 }} />
              <PolarRadiusAxis tick={{ fill: '#475569', fontSize: 9 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Radar name="Amount" dataKey="amount" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Monthly net summary table */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card overflow-hidden">
        <div className="p-5 border-b border-surface-800/60">
          <h3 className="text-base font-semibold text-white">Month-by-Month Summary</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-800/60">
                {['Month', 'Income', 'Expenses', 'Net Balance', 'Savings %'].map((h) => (
                  <th key={h} className="px-5 py-3 text-xs text-surface-500 uppercase tracking-wider font-medium text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...monthlyData].reverse().map((row) => {
                const net = row.income - row.expense;
                const savPct = row.income > 0 ? Math.round((net / row.income) * 100) : 0;
                return (
                  <tr key={row.month} className="tx-row">
                    <td className="px-5 py-3 text-white font-medium">{row.month}</td>
                    <td className="px-5 py-3 text-income font-mono">₹{row.income.toLocaleString('en-IN')}</td>
                    <td className="px-5 py-3 text-expense font-mono">₹{row.expense.toLocaleString('en-IN')}</td>
                    <td className={`px-5 py-3 font-bold font-mono ${net >= 0 ? 'text-income' : 'text-expense'}`}>
                      {net >= 0 ? '+' : ''}₹{net.toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`badge ${savPct >= 20 ? 'badge-income' : 'badge-expense'}`}>
                        {savPct}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
