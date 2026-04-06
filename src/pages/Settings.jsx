import { motion } from 'framer-motion';
import { Shield, Eye, Moon, Sun, Database, Trash2 } from 'lucide-react';
import useStore from '../store/useStore';
import { initialTransactions } from '../data/mockData';

export default function Settings() {
  const { role, setRole, darkMode, toggleDarkMode, transactions, addTransaction } = useStore();
  const store = useStore();

  const resetData = () => {
    if (confirm('Reset all transactions to default mock data? This cannot be undone.')) {
      store.setState({ transactions: initialTransactions });
    }
  };

  const clearData = () => {
    if (confirm('Clear ALL transactions? This cannot be undone.')) {
      store.setState({ transactions: [] });
    }
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h2 className="text-xl font-bold text-white">Settings</h2>
        <p className="text-sm text-surface-500 mt-0.5">Manage your preferences</p>
      </div>

      {/* Role */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 space-y-4">
        <h3 className="text-sm font-semibold text-white">User Role</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'admin', icon: Shield, label: 'Admin', desc: 'Can add, edit, and delete transactions' },
            { id: 'viewer', icon: Eye, label: 'Viewer', desc: 'Read-only access to dashboard' },
          ].map(({ id, icon: Icon, label, desc }) => (
            <button
              key={id}
              onClick={() => setRole(id)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${role === id
                  ? 'border-primary-500/60 bg-primary-500/10 text-white'
                  : 'border-surface-700/50 text-surface-400 hover:border-surface-600 hover:text-white'
                }`}
            >
              <Icon className="w-5 h-5 mb-2" />
              <p className="text-sm font-semibold">{label}</p>
              <p className="text-xs opacity-70 mt-0.5">{desc}</p>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Appearance */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
        <h3 className="text-sm font-semibold text-white mb-4">Appearance</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon className="w-5 h-5 text-primary-400" /> : <Sun className="w-5 h-5 text-yellow-400" />}
            <div>
              <p className="text-sm text-white font-medium">{darkMode ? 'Dark Mode' : 'Light Mode'}</p>
              <p className="text-xs text-surface-500">Toggle the color theme</p>
            </div>
          </div>
          <button
            onClick={toggleDarkMode}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${darkMode ? 'bg-primary-600' : 'bg-surface-600'}`}
          >
            <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${darkMode ? 'translate-x-6' : ''}`} />
          </button>
        </div>
      </motion.div>

      {/* Data management */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 space-y-4">
        <h3 className="text-sm font-semibold text-white">Data Management</h3>
        <div className="text-sm text-surface-400">
          <p>Total transactions: <span className="text-white font-semibold">{transactions.length}</span></p>
          <p className="mt-1 text-xs text-surface-600">Data is stored in your browser's LocalStorage.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={resetData}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-surface-700/60 
                       text-sm text-surface-300 hover:text-white hover:border-accent-500/50 transition-all"
          >
            <Database className="w-4 h-4" /> Reset to Demo Data
          </button>
          <button
            onClick={clearData}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-expense/30 
                       text-sm text-expense hover:bg-expense/10 transition-all"
          >
            <Trash2 className="w-4 h-4" /> Clear All Data
          </button>
        </div>
      </motion.div>

      {/* About */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
        <h3 className="text-sm font-semibold text-white mb-2">About FinFlow</h3>
        <p className="text-sm text-surface-400">Version 1.0.0 — A modern finance dashboard built with React, Tailwind CSS, Recharts & Framer Motion.</p>
        <div className="flex gap-2 mt-3">
          <span className="badge bg-primary-500/15 text-primary-400 border border-primary-500/25">React</span>
          <span className="badge bg-accent-500/15 text-accent-400 border border-accent-500/25">Tailwind</span>
          <span className="badge bg-surface-700/50 text-surface-300 border border-surface-600/50">Recharts</span>
          <span className="badge bg-surface-700/50 text-surface-300 border border-surface-600/50">Zustand</span>
        </div>
      </motion.div>
    </div>
  );
}
