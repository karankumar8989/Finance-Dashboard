// ─── Category definitions ─────────────────────────────────────────────────────
export const CATEGORIES = [
  { id: 'food', label: 'Food & Dining', icon: '🍔', color: '#f59e0b' },
  { id: 'travel', label: 'Travel', icon: '✈️', color: '#3b82f6' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️', color: '#ec4899' },
  { id: 'bills', label: 'Bills & Utilities', icon: '💡', color: '#8b5cf6' },
  { id: 'health', label: 'Health', icon: '❤️', color: '#ef4444' },
  { id: 'salary', label: 'Salary', icon: '💼', color: '#10b981' },
  { id: 'investment', label: 'Investment', icon: '📈', color: '#14b8a6' },
  { id: 'freelance', label: 'Freelance', icon: '💻', color: '#6366f1' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎮', color: '#f97316' },
  { id: 'groceries', label: 'Groceries', icon: '🛒', color: '#84cc16' },
  { id: 'transport', label: 'Transport', icon: '🚗', color: '#06b6d4' },
  { id: 'rent', label: 'Rent', icon: '🏠', color: '#a855f7' },
];

export const getCategoryMeta = (id) =>
  CATEGORIES.find((c) => c.id === id) || { id, label: id, icon: '💰', color: '#64748b' };

// ─── 6 months of mock transactions ───────────────────────────────────────────
export const initialTransactions = [
  // April 2026
  { id: '1', date: '2026-04-01', description: 'Monthly Salary', category: 'salary', type: 'income', amount: 85000 },
  { id: '2', date: '2026-04-01', description: 'Apartment Rent', category: 'rent', type: 'expense', amount: 18000 },
  { id: '3', date: '2026-04-02', description: 'Swiggy – Lunch order', category: 'food', type: 'expense', amount: 450 },
  { id: '4', date: '2026-04-03', description: 'Mutual Fund SIP', category: 'investment', type: 'expense', amount: 10000 },
  { id: '5', date: '2026-04-04', description: 'Amazon Shopping', category: 'shopping', type: 'expense', amount: 3200 },
  { id: '6', date: '2026-04-05', description: 'Freelance Project Payment', category: 'freelance', type: 'income', amount: 25000 },
  { id: '7', date: '2026-04-07', description: 'Electricity Bill', category: 'bills', type: 'expense', amount: 1800 },
  { id: '8', date: '2026-04-08', description: 'Ola Ride – Office', category: 'transport', type: 'expense', amount: 240 },
  { id: '9', date: '2026-04-10', description: 'BigBasket Groceries', category: 'groceries', type: 'expense', amount: 2800 },
  { id: '10', date: '2026-04-12', description: 'Netflix + Spotify', category: 'entertainment', type: 'expense', amount: 850 },
  { id: '11', date: '2026-04-14', description: 'Weekend Trip – Goa', category: 'travel', type: 'expense', amount: 14500 },
  { id: '12', date: '2026-04-15', description: 'Pharmacy – Vitamins', category: 'health', type: 'expense', amount: 680 },
  { id: '13', date: '2026-04-18', description: 'Zomato – Dinner', category: 'food', type: 'expense', amount: 620 },
  { id: '14', date: '2026-04-20', description: 'Dividend – HDFC', category: 'investment', type: 'income', amount: 3200 },
  { id: '15', date: '2026-04-22', description: 'Myntra – Clothing', category: 'shopping', type: 'expense', amount: 4100 },
  { id: '16', date: '2026-04-25', description: 'Internet Bill', category: 'bills', type: 'expense', amount: 999 },
  { id: '17', date: '2026-04-28', description: 'Gym Membership', category: 'health', type: 'expense', amount: 2500 },
  { id: '18', date: '2026-04-30', description: 'Freelance – Design work', category: 'freelance', type: 'income', amount: 12000 },

  // March 2026
  { id: '19', date: '2026-03-01', description: 'Monthly Salary', category: 'salary', type: 'income', amount: 85000 },
  { id: '20', date: '2026-03-01', description: 'Apartment Rent', category: 'rent', type: 'expense', amount: 18000 },
  { id: '21', date: '2026-03-03', description: 'Swiggy – Breakfast', category: 'food', type: 'expense', amount: 320 },
  { id: '22', date: '2026-03-05', description: 'Mutual Fund SIP', category: 'investment', type: 'expense', amount: 10000 },
  { id: '23', date: '2026-03-07', description: 'Flipkart – Electronics', category: 'shopping', type: 'expense', amount: 8900 },
  { id: '24', date: '2026-03-10', description: 'BESCOM Electricity', category: 'bills', type: 'expense', amount: 2100 },
  { id: '25', date: '2026-03-12', description: 'Rapido – Daily commute', category: 'transport', type: 'expense', amount: 450 },
  { id: '26', date: '2026-03-15', description: 'Freelance – App development', category: 'freelance', type: 'income', amount: 35000 },
  { id: '27', date: '2026-03-17', description: 'BigBasket Weekly', category: 'groceries', type: 'expense', amount: 3100 },
  { id: '28', date: '2026-03-20', description: 'Movie – PVR IMAX', category: 'entertainment', type: 'expense', amount: 1200 },
  { id: '29', date: '2026-03-22', description: 'Doctor Consultation', category: 'health', type: 'expense', amount: 900 },
  { id: '30', date: '2026-03-25', description: 'Weekend – Coorg trip', category: 'travel', type: 'expense', amount: 9800 },
  { id: '31', date: '2026-03-28', description: 'Dividend – Reliance', category: 'investment', type: 'income', amount: 1800 },
  { id: '32', date: '2026-03-30', description: 'Internet Bill', category: 'bills', type: 'expense', amount: 999 },

  // February 2026
  { id: '33', date: '2026-02-01', description: 'Monthly Salary', category: 'salary', type: 'income', amount: 85000 },
  { id: '34', date: '2026-02-01', description: 'Apartment Rent', category: 'rent', type: 'expense', amount: 18000 },
  { id: '35', date: '2026-02-03', description: 'Zomato – Valentines dinner', category: 'food', type: 'expense', amount: 2800 },
  { id: '36', date: '2026-02-05', description: 'Mutual Fund SIP', category: 'investment', type: 'expense', amount: 10000 },
  { id: '37', date: '2026-02-07', description: 'Amazon – Valentine gifts', category: 'shopping', type: 'expense', amount: 5600 },
  { id: '38', date: '2026-02-10', description: 'Electricity Bill', category: 'bills', type: 'expense', amount: 1600 },
  { id: '39', date: '2026-02-12', description: 'Freelance – Content writing', category: 'freelance', type: 'income', amount: 8000 },
  { id: '40', date: '2026-02-15', description: 'BigBasket Groceries', category: 'groceries', type: 'expense', amount: 2600 },
  { id: '41', date: '2026-02-18', description: 'OTT Subscriptions bundle', category: 'entertainment', type: 'expense', amount: 1400 },
  { id: '42', date: '2026-02-20', description: 'Pharmacy', category: 'health', type: 'expense', amount: 450 },
  { id: '43', date: '2026-02-22', description: 'Uber – Airport drop', category: 'transport', type: 'expense', amount: 800 },
  { id: '44', date: '2026-02-25', description: 'Weekend – Ooty trip', category: 'travel', type: 'expense', amount: 12000 },
  { id: '45', date: '2026-02-28', description: 'Internet Bill', category: 'bills', type: 'expense', amount: 999 },

  // January 2026
  { id: '46', date: '2026-01-01', description: 'Monthly Salary', category: 'salary', type: 'income', amount: 82000 },
  { id: '47', date: '2026-01-01', description: 'Apartment Rent', category: 'rent', type: 'expense', amount: 18000 },
  { id: '48', date: '2026-01-05', description: 'New Year Party – Food', category: 'food', type: 'expense', amount: 3200 },
  { id: '49', date: '2026-01-07', description: 'Mutual Fund SIP', category: 'investment', type: 'expense', amount: 10000 },
  { id: '50', date: '2026-01-10', description: 'Myntra – Winter sale', category: 'shopping', type: 'expense', amount: 6800 },
  { id: '51', date: '2026-01-12', description: 'Electricity Bill – Winter', category: 'bills', type: 'expense', amount: 2400 },
  { id: '52', date: '2026-01-15', description: 'Freelance – UI Design', category: 'freelance', type: 'income', amount: 20000 },
  { id: '53', date: '2026-01-18', description: 'BigBasket Groceries', category: 'groceries', type: 'expense', amount: 3400 },
  { id: '54', date: '2026-01-22', description: 'Steam – Games purchase', category: 'entertainment', type: 'expense', amount: 2200 },
  { id: '55', date: '2026-01-25', description: 'Internet + OTT Bundle', category: 'bills', type: 'expense', amount: 1499 },
  { id: '56', date: '2026-01-28', description: 'Gym Membership', category: 'health', type: 'expense', amount: 2500 },

  // December 2025
  { id: '57', date: '2025-12-01', description: 'Monthly Salary', category: 'salary', type: 'income', amount: 82000 },
  { id: '58', date: '2025-12-01', description: 'Apartment Rent', category: 'rent', type: 'expense', amount: 18000 },
  { id: '59', date: '2025-12-05', description: 'Swiggy – Office lunch', category: 'food', type: 'expense', amount: 580 },
  { id: '60', date: '2025-12-07', description: 'Mutual Fund SIP', category: 'investment', type: 'expense', amount: 10000 },
  { id: '61', date: '2025-12-10', description: 'Christmas gifts – Amazon', category: 'shopping', type: 'expense', amount: 9200 },
  { id: '62', date: '2025-12-15', description: 'Freelance – Website build', category: 'freelance', type: 'income', amount: 45000 },
  { id: '63', date: '2025-12-18', description: 'BigBasket – Festive stock', category: 'groceries', type: 'expense', amount: 4200 },
  { id: '64', date: '2025-12-22', description: 'Year-end trip – Manali', category: 'travel', type: 'expense', amount: 22000 },
  { id: '65', date: '2025-12-25', description: 'Christmas dinner', category: 'food', type: 'expense', amount: 3500 },
  { id: '66', date: '2025-12-28', description: 'Year-end bonus', category: 'salary', type: 'income', amount: 30000 },
  { id: '67', date: '2025-12-30', description: 'Electricity Bill', category: 'bills', type: 'expense', amount: 1900 },

  // November 2025
  { id: '68', date: '2025-11-01', description: 'Monthly Salary', category: 'salary', type: 'income', amount: 82000 },
  { id: '69', date: '2025-11-01', description: 'Apartment Rent', category: 'rent', type: 'expense', amount: 18000 },
  { id: '70', date: '2025-11-05', description: 'Diwali shopping – Myntra', category: 'shopping', type: 'expense', amount: 12000 },
  { id: '71', date: '2025-11-07', description: 'Mutual Fund SIP', category: 'investment', type: 'expense', amount: 10000 },
  { id: '72', date: '2025-11-10', description: 'Diwali sweets & gifts', category: 'food', type: 'expense', amount: 4500 },
  { id: '73', date: '2025-11-15', description: 'Freelance – Data analysis', category: 'freelance', type: 'income', amount: 18000 },
  { id: '74', date: '2025-11-18', description: 'BigBasket Groceries', category: 'groceries', type: 'expense', amount: 2900 },
  { id: '75', date: '2025-11-20', description: 'Electricity Bill – Diwali', category: 'bills', type: 'expense', amount: 2600 },
  { id: '76', date: '2025-11-22', description: 'Weekend getaway – Wayanad', category: 'travel', type: 'expense', amount: 8500 },
  { id: '77', date: '2025-11-28', description: 'Doctor + medication', category: 'health', type: 'expense', amount: 1400 },
  { id: '78', date: '2025-11-30', description: 'Internet Bill', category: 'bills', type: 'expense', amount: 999 },
];

// ─── Monthly balance trend data ───────────────────────────────────────────────
export const getMonthlyTrend = (transactions) => {
  const monthMap = {};
  transactions.forEach(({ date, type, amount }) => {
    const key = date.slice(0, 7); // YYYY-MM
    if (!monthMap[key]) monthMap[key] = { income: 0, expense: 0 };
    if (type === 'income') monthMap[key].income += amount;
    else monthMap[key].expense += amount;
  });
  return Object.entries(monthMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, { income, expense }]) => ({
      month: new Date(month + '-01').toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
      income,
      expense,
      balance: income - expense,
    }));
};

// ─── Spending by category ─────────────────────────────────────────────────────
export const getCategoryBreakdown = (transactions) => {
  const map = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach(({ category, amount }) => {
      map[category] = (map[category] || 0) + amount;
    });

  return Object.entries(map)
    .map(([id, value]) => {
      const meta = CATEGORIES.find((c) => c.id === id) || { label: id, color: '#64748b', icon: '💰' };
      return { name: meta.label, value, color: meta.color, icon: meta.icon, id };
    })
    .sort((a, b) => b.value - a.value);
};
