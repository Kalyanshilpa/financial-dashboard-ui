// ─── NUMBER FORMATTING ────────────────────────────────────────────────────────

/**
 * Format a number as Indian Rupee currency
 */
export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

/**
 * Format a number as a short currency string (e.g. ₹12k)
 */
export const formatCurrencyShort = (value) => {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}k`;
  return `₹${value}`;
};

/**
 * Format a date string into a human-readable label
 */
export const formatMonthLabel = (monthKey) =>
  new Date(monthKey + "-01").toLocaleDateString("en-IN", {
    month: "short",
    year: "2-digit",
  });

// ─── TRANSACTION AGGREGATION ──────────────────────────────────────────────────

/**
 * Compute totals: income, expenses, balance from a list of transactions
 */
export const computeTotals = (transactions) => {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    income,
    expenses,
    balance: income - expenses,
    savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0,
  };
};

/**
 * Group transactions by month and compute per-month income/expense/balance
 */
export const getMonthlyBreakdown = (transactions) => {
  const months = {};

  transactions.forEach((t) => {
    const key = t.date.slice(0, 7);
    if (!months[key]) months[key] = { key, income: 0, expenses: 0 };
    if (t.type === "income") months[key].income += t.amount;
    else months[key].expenses += t.amount;
  });

  return Object.values(months)
    .sort((a, b) => a.key.localeCompare(b.key))
    .map((m) => ({
      ...m,
      balance: m.income - m.expenses,
      label: formatMonthLabel(m.key),
    }));
};

/**
 * Get spending totals grouped by category, sorted descending
 */
export const getCategoryBreakdown = (transactions) => {
  const cats = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      cats[t.category] = (cats[t.category] || 0) + t.amount;
    });

  return Object.entries(cats)
    .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }))
    .sort((a, b) => b.value - a.value);
};

/**
 * Compute percentage change between two values
 */
export const percentChange = (current, previous) => {
  if (!previous) return 0;
  return ((current - previous) / previous) * 100;
};

// ─── FILTERING & SORTING ──────────────────────────────────────────────────────

/**
 * Filter and sort a transaction list based on current filter state
 */
export const applyFilters = (transactions, { type, category, query, sortBy, sortDir }) => {
  let result = [...transactions];

  if (type !== "all") result = result.filter((t) => t.type === type);
  if (category !== "all") result = result.filter((t) => t.category === category);
  if (query) {
    const q = query.toLowerCase();
    result = result.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  result.sort((a, b) => {
    let va = a[sortBy];
    let vb = b[sortBy];
    if (sortBy === "amount") { va = +va; vb = +vb; }
    return sortDir === "asc" ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
  });

  return result;
};

// ─── LOCAL STORAGE ────────────────────────────────────────────────────────────

export const storage = {
  get: (key, fallback = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn("localStorage write failed");
    }
  },
};

// ─── CSV EXPORT ───────────────────────────────────────────────────────────────

export const exportToCSV = (transactions, filename = "transactions.csv") => {
  const headers = ["Date", "Name", "Category", "Type", "Amount", "Status"];
  const rows = transactions.map((t) => [
    t.date, t.name, t.category, t.type, t.amount, t.status,
  ]);

  const content = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([content], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};
