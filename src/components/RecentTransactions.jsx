import { motion } from 'framer-motion';
import { getCategoryMeta } from '../data/mockData';

export default function RecentTransactions({ transactions }) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-white">Recent Transactions</h2>
          <p className="text-xs text-surface-500 mt-0.5">Latest activity</p>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-surface-600">
          <span className="text-4xl mb-2">📭</span>
          <p className="text-sm">No transactions yet</p>
        </div>
      ) : (
        <div className="space-y-2">
          {transactions.slice(0, 6).map((tx, i) => {
            const meta = getCategoryMeta(tx.category);
            return (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-800/50 transition-colors"
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                  style={{ background: meta.color + '20', border: `1px solid ${meta.color}30` }}
                >
                  {meta.icon}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{tx.description}</p>
                  <p className="text-xs text-surface-500">{new Date(tx.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                </div>

                {/* Amount */}
                <span className={`text-sm font-bold font-mono shrink-0 ${tx.type === 'income' ? 'text-income' : 'text-expense'}`}>
                  {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                </span>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
