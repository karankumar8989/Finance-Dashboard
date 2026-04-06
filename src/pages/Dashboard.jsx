import { motion } from 'framer-motion';
import { Wallet, TrendingUp, TrendingDown, Plus } from 'lucide-react';
import useStore from '../store/useStore';
import SummaryCard from '../components/SummaryCard';
import BalanceTrendChart from '../components/BalanceTrendChart';
import SpendingDonutChart from '../components/SpendingDonutChart';
import RecentTransactions from '../components/RecentTransactions';
import { getMonthlyTrend, getCategoryBreakdown } from '../data/mockData';

export default function Dashboard() {
  const { getSummary, transactions, role, setActivePage } = useStore();
  const { totalBalance, totalIncome, totalExpense } = getSummary();
  const monthlyTrend = getMonthlyTrend(transactions);
  const categoryData = getCategoryBreakdown(transactions);

  // Simple MoM trend calc for change %
  const lastTwo = monthlyTrend.slice(-2);
  const incomeChange = lastTwo.length === 2 ? Math.round(((lastTwo[1].income - lastTwo[0].income) / (lastTwo[0].income || 1)) * 100) : 0;
  const expenseChange = lastTwo.length === 2 ? Math.round(((lastTwo[1].expense - lastTwo[0].expense) / (lastTwo[0].expense || 1)) * 100) : 0;

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-xl font-bold text-white">
            Good evening, <span className="gradient-text">FinFlow User</span> 👋
          </h2>
          <p className="text-sm text-surface-500 mt-0.5">Here's your financial overview</p>
        </div>
        {role === 'admin' && (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActivePage('transactions')}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Transaction
          </motion.button>
        )}
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Balance"
          amount={totalBalance}
          change={5}
          changeLabel="vs last month"
          icon={Wallet}
          gradient="from-primary-500 to-primary-700"
          delay={0}
        />
        <SummaryCard
          title="Total Income"
          amount={totalIncome}
          change={incomeChange}
          changeLabel="vs last month"
          icon={TrendingUp}
          gradient="from-income to-emerald-700"
          delay={0.1}
        />
        <SummaryCard
          title="Total Expenses"
          amount={totalExpense}
          change={expenseChange}
          changeLabel="vs last month"
          icon={TrendingDown}
          gradient="from-expense to-rose-700"
          delay={0.2}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        <div className="xl:col-span-3">
          <BalanceTrendChart data={monthlyTrend} />
        </div>
        <div className="xl:col-span-2">
          <SpendingDonutChart data={categoryData} />
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <RecentTransactions transactions={transactions} />
        </div>
        {/* Quick stats */}
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">Quick Stats</h2>
          {[
            { label: 'Avg. Monthly Spend', value: `₹${Math.round(totalExpense / Math.max(monthlyTrend.length, 1)).toLocaleString('en-IN')}`, icon: '📊' },
            { label: 'Savings Rate', value: `${totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0}%`, icon: '💰' },
            { label: 'Top Spend Category', value: categoryData[0]?.name || '—', icon: categoryData[0]?.icon || '📂' },
            { label: 'Total Transactions', value: transactions.length, icon: '🔢' },
            { label: 'Income Sources', value: [...new Set(transactions.filter(t => t.type === 'income').map(t => t.category))].length, icon: '💼' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className="flex items-center justify-between py-2.5 border-b border-surface-800/50 last:border-0"
            >
              <div className="flex items-center gap-2 text-sm text-surface-400">
                <span>{stat.icon}</span>
                {stat.label}
              </div>
              <span className="text-sm font-semibold text-white">{stat.value}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
