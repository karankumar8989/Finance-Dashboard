import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ArrowUpDown, Plus, Pencil, Trash2, ChevronUp, ChevronDown, X, Download } from 'lucide-react';
import useStore from '../store/useStore';
import { CATEGORIES, getCategoryMeta } from '../data/mockData';
import TransactionModal from '../components/TransactionModal';

export default function Transactions() {
  const { role, filters, setFilter, resetFilters, getFilteredTransactions, deleteTransaction } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState(null);

  const transactions = getFilteredTransactions();

  const handleSort = (field) => {
    if (filters.sortBy === field) {
      setFilter('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setFilter('sortBy', field);
      setFilter('sortDir', 'desc');
    }
  };

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field) return <ArrowUpDown className="w-3.5 h-3.5 opacity-40" />;
    return filters.sortDir === 'asc'
      ? <ChevronUp className="w-3.5 h-3.5 text-primary-400" />
      : <ChevronDown className="w-3.5 h-3.5 text-primary-400" />;
  };

  // CSV export
  const exportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map((t) => [t.date, `"${t.description}"`, t.category, t.type, t.amount]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'transactions.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const openAdd = () => { setEditTx(null); setShowModal(true); };
  const openEdit = (tx) => { setEditTx(tx); setShowModal(true); };

  return (
    <div className="p-6 space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Transactions</h2>
          <p className="text-sm text-surface-500 mt-0.5">{transactions.length} records found</p>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={exportCSV}
            className="btn-ghost flex items-center gap-2 text-xs"
          >
            <Download className="w-4 h-4" /> Export CSV
          </motion.button>
          {role === 'admin' && (
            <motion.button
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={openAdd}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Transaction
            </motion.button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-wrap gap-3 items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
          <input
            className="fin-input pl-9 w-full"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
          />
        </div>

        {/* Type filter */}
        <div className="flex bg-surface-800/50 border border-surface-700/60 rounded-xl overflow-hidden text-sm">
          {['all', 'income', 'expense'].map((t) => (
            <button
              key={t}
              onClick={() => setFilter('type', t)}
              className={`px-3 py-2 capitalize font-medium transition-colors ${filters.type === t
                  ? t === 'income' ? 'bg-income/20 text-income'
                    : t === 'expense' ? 'bg-expense/20 text-expense'
                      : 'bg-primary-600/30 text-primary-300'
                  : 'text-surface-500 hover:text-white'
                }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <select
          className="fin-input text-sm"
          value={filters.category}
          onChange={(e) => setFilter('category', e.target.value)}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
          ))}
        </select>

        {/* Reset */}
        {(filters.search || filters.type !== 'all' || filters.category !== 'all') && (
          <button onClick={resetFilters} className="flex items-center gap-1 text-xs text-surface-500 hover:text-white transition-colors">
            <X className="w-3.5 h-3.5" /> Clear
          </button>
        )}
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-800/60 text-left">
                <th className="px-5 py-3.5 text-xs text-surface-500 uppercase tracking-wider font-medium">
                  <button onClick={() => handleSort('date')} className="flex items-center gap-1.5 hover:text-white transition-colors">
                    Date <SortIcon field="date" />
                  </button>
                </th>
                <th className="px-5 py-3.5 text-xs text-surface-500 uppercase tracking-wider font-medium">Description</th>
                <th className="px-5 py-3.5 text-xs text-surface-500 uppercase tracking-wider font-medium">Category</th>
                <th className="px-5 py-3.5 text-xs text-surface-500 uppercase tracking-wider font-medium">Type</th>
                <th className="px-5 py-3.5 text-xs text-surface-500 uppercase tracking-wider font-medium text-right">
                  <button onClick={() => handleSort('amount')} className="flex items-center gap-1.5 ml-auto hover:text-white transition-colors">
                    Amount <SortIcon field="amount" />
                  </button>
                </th>
                {role === 'admin' && (
                  <th className="px-5 py-3.5 text-xs text-surface-500 uppercase tracking-wider font-medium text-right">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan={role === 'admin' ? 6 : 5} className="text-center py-16 text-surface-600">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-4xl">🔍</span>
                        <p>No transactions match your filters</p>
                        <button onClick={resetFilters} className="text-primary-400 text-xs hover:underline">Clear filters</button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  transactions.map((tx, i) => {
                    const meta = getCategoryMeta(tx.category);
                    return (
                      <motion.tr
                        key={tx.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ delay: Math.min(i * 0.03, 0.3) }}
                        className="tx-row"
                      >
                        <td className="px-5 py-3.5 text-surface-400 text-xs whitespace-nowrap font-mono">
                          {new Date(tx.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="px-5 py-3.5 text-white max-w-xs">
                          <span className="truncate block">{tx.description}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                            style={{ background: meta.color + '20', color: meta.color, border: `1px solid ${meta.color}30` }}
                          >
                            {meta.icon} {meta.label}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`badge ${tx.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                            {tx.type === 'income' ? '↑' : '↓'} {tx.type}
                          </span>
                        </td>
                        <td className={`px-5 py-3.5 text-right font-bold font-mono whitespace-nowrap ${tx.type === 'income' ? 'text-income' : 'text-expense'}`}>
                          {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                        </td>
                        {role === 'admin' && (
                          <td className="px-5 py-3.5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => openEdit(tx)}
                                className="p-1.5 rounded-lg text-surface-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => deleteTransaction(tx.id)}
                                className="p-1.5 rounded-lg text-surface-500 hover:text-expense hover:bg-expense/10 transition-all"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        )}
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <TransactionModal
        isOpen={showModal}
        onClose={() => { setShowModal(false); setEditTx(null); }}
        editTx={editTx}
      />
    </div>
  );
}
