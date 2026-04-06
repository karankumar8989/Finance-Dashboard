import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialTransactions } from '../data/mockData';

const useStore = create(
  persist(
    (set, get) => ({
      // ─── Role ─────────────────────────────────────────────────────
      role: 'admin', // 'admin' | 'viewer'
      setRole: (role) => set({ role }),

      // ─── Dark Mode ────────────────────────────────────────────────
      darkMode: true,
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

      // ─── Sidebar ──────────────────────────────────────────────────
      sidebarOpen: true,
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

      // ─── Active Page ─────────────────────────────────────────────
      activePage: 'dashboard',
      setActivePage: (page) => set({ activePage: page }),

      // ─── Transactions ─────────────────────────────────────────────
      transactions: initialTransactions,

      addTransaction: (tx) =>
        set((s) => ({
          transactions: [
            { ...tx, id: Date.now().toString() },
            ...s.transactions,
          ],
        })),

      updateTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((tx) =>
            tx.id === id ? { ...tx, ...updates } : tx
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((tx) => tx.id !== id),
        })),

      // ─── Filters ─────────────────────────────────────────────────
      filters: {
        search: '',
        type: 'all',       // 'all' | 'income' | 'expense'
        category: 'all',
        sortBy: 'date',    // 'date' | 'amount'
        sortDir: 'desc',   // 'asc' | 'desc'
      },
      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),
      resetFilters: () =>
        set({ filters: { search: '', type: 'all', category: 'all', sortBy: 'date', sortDir: 'desc' } }),

      // ─── Derived: filtered transactions ──────────────────────────
      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let list = [...transactions];

        if (filters.search)
          list = list.filter(
            (tx) =>
              tx.description.toLowerCase().includes(filters.search.toLowerCase()) ||
              tx.category.toLowerCase().includes(filters.search.toLowerCase())
          );

        if (filters.type !== 'all')
          list = list.filter((tx) => tx.type === filters.type);

        if (filters.category !== 'all')
          list = list.filter((tx) => tx.category === filters.category);

        list.sort((a, b) => {
          if (filters.sortBy === 'amount') {
            return filters.sortDir === 'asc' ? a.amount - b.amount : b.amount - a.amount;
          }
          // date
          return filters.sortDir === 'asc'
            ? new Date(a.date) - new Date(b.date)
            : new Date(b.date) - new Date(a.date);
        });

        return list;
      },

      // ─── Derived: summary ────────────────────────────────────────
      getSummary: () => {
        const { transactions } = get();
        const totalIncome = transactions.filter((t) => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
        const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
        return {
          totalBalance: totalIncome - totalExpense,
          totalIncome,
          totalExpense,
        };
      },
    }),
    {
      name: 'finflow-storage',
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        darkMode: s.darkMode,
      }),
    }
  )
);

export default useStore;
