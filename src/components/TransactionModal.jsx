import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import useStore from '../store/useStore';
import { CATEGORIES } from '../data/mockData';

const emptyForm = {
  description: '',
  amount: '',
  date: new Date().toISOString().slice(0, 10),
  category: 'food',
  type: 'expense',
};

export default function TransactionModal({ isOpen, onClose, editTx }) {
  const { addTransaction, updateTransaction } = useStore();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTx) {
      setForm({ ...editTx, amount: String(editTx.amount) });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [editTx, isOpen]);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Valid amount required';
    if (!form.date) e.date = 'Date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = { ...form, amount: parseFloat(form.amount) };
    if (editTx) {
      updateTransaction(editTx.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative glass-card w-full max-w-md p-6 shadow-glass z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-semibold text-white">
                {editTx ? 'Edit Transaction' : 'Add Transaction'}
              </h3>
              <button onClick={onClose} className="p-1.5 rounded-lg text-surface-400 hover:text-white hover:bg-surface-700/60 transition-all">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Type toggle */}
              <div className="flex bg-surface-800/60 border border-surface-700/50 rounded-xl overflow-hidden">
                {['expense', 'income'].map((t) => (
                  <button
                    key={t} type="button"
                    onClick={() => setForm((f) => ({ ...f, type: t }))}
                    className={`flex-1 py-2.5 text-sm font-medium capitalize transition-all ${form.type === t
                        ? t === 'income'
                          ? 'bg-income/20 text-income'
                          : 'bg-expense/20 text-expense'
                        : 'text-surface-500 hover:text-white'
                      }`}
                  >
                    {t === 'income' ? '↑ Income' : '↓ Expense'}
                  </button>
                ))}
              </div>

              {/* Description */}
              <div>
                <label className="text-xs text-surface-400 mb-1.5 block">Description</label>
                <input
                  className={`fin-input w-full ${errors.description ? 'border-expense/60' : ''}`}
                  placeholder="e.g. Monthly Salary"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                />
                {errors.description && <p className="text-xs text-expense mt-1">{errors.description}</p>}
              </div>

              {/* Amount */}
              <div>
                <label className="text-xs text-surface-400 mb-1.5 block">Amount (₹)</label>
                <input
                  type="number" min="1" step="0.01"
                  className={`fin-input w-full font-mono ${errors.amount ? 'border-expense/60' : ''}`}
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                />
                {errors.amount && <p className="text-xs text-expense mt-1">{errors.amount}</p>}
              </div>

              {/* Category & Date */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-surface-400 mb-1.5 block">Category</label>
                  <select
                    className="fin-input w-full text-sm"
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-surface-400 mb-1.5 block">Date</label>
                  <input
                    type="date"
                    className={`fin-input w-full text-sm ${errors.date ? 'border-expense/60' : ''}`}
                    value={form.date}
                    onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                  />
                  {errors.date && <p className="text-xs text-expense mt-1">{errors.date}</p>}
                </div>
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={onClose} className="btn-ghost flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">
                  {editTx ? 'Update' : 'Add Transaction'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
