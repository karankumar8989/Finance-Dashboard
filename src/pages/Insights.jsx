import { motion } from 'framer-motion';
import useStore from '../store/useStore';
import { getCategoryBreakdown, getMonthlyTrend } from '../data/mockData';

function InsightCard({ icon, title, value, message, borderColor, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="insight-card"
      style={{ borderColor }}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
          style={{ background: borderColor + '15', border: `1px solid ${borderColor}30` }}
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-surface-500 uppercase tracking-wide font-medium">{title}</p>
          {value && <p className="text-xl font-bold text-white mt-0.5">{value}</p>}
          <p className="text-sm text-surface-400 mt-1 leading-relaxed">{message}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Insights() {
  const { transactions, getSummary } = useStore();
  const { totalIncome, totalExpense } = getSummary();

  const categoryData = getCategoryBreakdown(transactions);
  const monthlyTrend = getMonthlyTrend(transactions);

  const topCategory = categoryData[0] || {};
  const lastTwo = monthlyTrend.slice(-2);
  const prevMonthSpend = lastTwo[0]?.expense || 0;
  const currMonthSpend = lastTwo[1]?.expense || 0;
  const spendChange = prevMonthSpend > 0
    ? Math.round(((currMonthSpend - prevMonthSpend) / prevMonthSpend) * 100)
    : 0;

  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;
  const avgMonthlyIncome = totalIncome / Math.max(monthlyTrend.length, 1);
  const avgMonthlyExpense = totalExpense / Math.max(monthlyTrend.length, 1);

  // How many months of runway at current spend
  const { totalBalance } = useStore.getState().getSummary();
  const runway = avgMonthlyExpense > 0 ? Math.round(totalBalance / avgMonthlyExpense) : 0;

  const insights = [
    {
      icon: topCategory.icon || '🏆',
      title: 'Highest Spending Category',
      value: topCategory.name || '—',
      message: topCategory.value
        ? `You spent ₹${topCategory.value.toLocaleString('en-IN')} on ${topCategory.name} — ${Math.round((topCategory.value / totalExpense) * 100)}% of total expenses.`
        : 'No expense data available.',
      borderColor: topCategory.color || '#6366f1',
    },
    {
      icon: spendChange > 0 ? '📈' : '📉',
      title: 'Monthly Spending Comparison',
      value: `${spendChange > 0 ? '+' : ''}${spendChange}%`,
      message: `You spent ₹${currMonthSpend.toLocaleString('en-IN')} this month vs ₹${prevMonthSpend.toLocaleString('en-IN')} last month. ${spendChange > 10 ? 'Consider reviewing large purchases.' : spendChange < 0 ? 'Great job reducing spending!' : "You're on track."
        }`,
      borderColor: spendChange > 0 ? '#f43f5e' : '#10b981',
    },
    {
      icon: '💰',
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      message: savingsRate >= 30
        ? `Excellent! You're saving ${savingsRate}% of your income. Financial experts recommend at least 20%.`
        : savingsRate >= 20
          ? `Good savings rate of ${savingsRate}%. Try to push it above 30% for better financial health.`
          : `Your savings rate of ${savingsRate}% is below the recommended 20%. Try reducing discretionary spending.`,
      borderColor: savingsRate >= 30 ? '#10b981' : savingsRate >= 20 ? '#f59e0b' : '#f43f5e',
    },
    {
      icon: '🛡️',
      title: 'Emergency Fund Runway',
      value: `${runway} months`,
      message: runway >= 6
        ? 'Your balance covers 6+ months of expenses — you have a solid emergency fund.'
        : runway >= 3
          ? `You have ${runway} months runway. Aim for at least 6 months of expenses.`
          : `Low runway of ${runway} months. Prioritize building your emergency fund.`,
      borderColor: runway >= 6 ? '#10b981' : runway >= 3 ? '#f59e0b' : '#f43f5e',
    },
    {
      icon: '🍔',
      title: 'Food & Dining Insight',
      value: null,
      message: (() => {
        const foodTotal = transactions.filter((t) => t.type === 'expense' && t.category === 'food').reduce((s, t) => s + t.amount, 0);
        const pct = totalExpense > 0 ? Math.round((foodTotal / totalExpense) * 100) : 0;
        return foodTotal > 0
          ? `You spent ₹${foodTotal.toLocaleString('en-IN')} on food (${pct}% of expenses). ${pct > 15 ? 'Cooking at home can save up to 60% of dining costs.' : 'Well managed food budget!'}`
          : 'No food expense data recorded yet.';
      })(),
      borderColor: '#f59e0b',
    },
    {
      icon: '✈️',
      title: 'Travel Spending',
      value: null,
      message: (() => {
        const travelTotal = transactions.filter((t) => t.type === 'expense' && t.category === 'travel').reduce((s, t) => s + t.amount, 0);
        return travelTotal > 0
          ? `Total travel spend: ₹${travelTotal.toLocaleString('en-IN')} across ${transactions.filter((t) => t.category === 'travel').length} trips. Plan in advance to reduce costs by up to 30%.`
          : 'No travel expenses recorded.';
      })(),
      borderColor: '#3b82f6',
    },
    {
      icon: '📊',
      title: 'Income Diversification',
      value: null,
      message: (() => {
        const incomeSources = [...new Set(transactions.filter((t) => t.type === 'income').map((t) => t.category))];
        return incomeSources.length > 1
          ? `You have ${incomeSources.length} income sources: ${incomeSources.join(', ')}. Diversified income reduces financial risk.`
          : 'You have a single income source. Consider adding a side income stream for stability.';
      })(),
      borderColor: '#14b8a6',
    },
    {
      icon: '📅',
      title: 'Average Monthly Balance',
      value: `₹${Math.round(avgMonthlyIncome - avgMonthlyExpense).toLocaleString('en-IN')}`,
      message: `Avg monthly income: ₹${Math.round(avgMonthlyIncome).toLocaleString('en-IN')} | Avg monthly expenses: ₹${Math.round(avgMonthlyExpense).toLocaleString('en-IN')}. Consistent surpluses lead to long-term wealth.`,
      borderColor: '#6366f1',
    },
  ];

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-white">Smart Insights</h2>
        <p className="text-sm text-surface-500 mt-0.5">AI-powered analysis of your financial data</p>
      </div>

      {/* Score banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card p-6 flex flex-wrap items-center gap-6 border border-primary-500/20"
      >
        <div className="relative w-24 h-24 shrink-0">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="32" stroke="#1e293b" strokeWidth="8" fill="none" />
            <circle
              cx="40" cy="40" r="32"
              stroke="#6366f1" strokeWidth="8" fill="none"
              strokeDasharray={`${(savingsRate * 200.96) / 100} 200.96`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-white">{savingsRate}%</span>
            <span className="text-xs text-surface-500">saved</span>
          </div>
        </div>
        <div>
          <p className="text-xs text-surface-500 uppercase tracking-wide">Financial Health Score</p>
          <p className="text-2xl font-bold gradient-text mt-1">
            {savingsRate >= 30 ? 'Excellent 🌟' : savingsRate >= 20 ? 'Good 👍' : 'Needs Attention ⚠️'}
          </p>
          <p className="text-sm text-surface-400 mt-1">Based on your savings rate, diversification, and spending patterns.</p>
        </div>
      </motion.div>

      {/* Insight cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((ins, i) => (
          <InsightCard key={i} {...ins} delay={i * 0.07} />
        ))}
      </div>
    </div>
  );
}
