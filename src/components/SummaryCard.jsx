import CountUp from './CountUp';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function SummaryCard({ title, amount, change, changeLabel, icon: Icon, gradient, delay = 0 }) {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
      className="summary-card group"
    >
      {/* Background glow orb */}
      <div className={`orb w-32 h-32 -top-8 -right-8 ${gradient.replace('from-', 'bg-').split(' ')[0]}`} />

      {/* Top row */}
      <div className="flex items-start justify-between relative z-10">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} 
                         flex items-center justify-center shadow-lg 
                         group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-5 h-5 text-white" />
        </div>

        {/* Trend badge */}
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold
                         ${isNeutral
            ? 'bg-surface-700/60 text-surface-400'
            : isPositive
              ? 'bg-income/15 text-income border border-income/25'
              : 'bg-expense/15 text-expense border border-expense/25'
          }`}>
          {isNeutral
            ? <Minus className="w-3 h-3" />
            : isPositive
              ? <TrendingUp className="w-3 h-3" />
              : <TrendingDown className="w-3 h-3" />
          }
          {Math.abs(change)}%
        </div>
      </div>

      {/* Amount */}
      <div className="mt-4 relative z-10">
        <p className="text-xs text-surface-500 font-medium uppercase tracking-wider">{title}</p>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-sm text-surface-400 font-medium">₹</span>
          <span className="text-2xl font-bold text-white font-mono">
            <CountUp end={amount} duration={1.2} />
          </span>
        </div>
        <p className="text-xs text-surface-500 mt-1">{changeLabel}</p>
      </div>
    </motion.div>
  );
}
