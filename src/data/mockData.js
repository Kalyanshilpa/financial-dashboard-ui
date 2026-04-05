// ─── CONSTANTS ───────────────────────────────────────────────────────────────

export const CATEGORIES = [
  "Food & Dining",
  "Transport",
  "Housing",
  "Shopping",
  "Health",
  "Entertainment",
  "Utilities",
  "Salary",
  "Freelance",
  "Investment",
];

export const CATEGORY_ICONS = {
  "Food & Dining": "🍜",
  Transport: "🚇",
  Housing: "🏠",
  Shopping: "🛍️",
  Health: "💊",
  Entertainment: "🎬",
  Utilities: "⚡",
  Salary: "💼",
  Freelance: "💻",
  Investment: "📈",
};

export const CATEGORY_COLORS = {
  "Food & Dining": "#FF6B6B",
  Transport: "#4ECDC4",
  Housing: "#45B7D1",
  Shopping: "#96CEB4",
  Health: "#FFEAA7",
  Entertainment: "#DDA0DD",
  Utilities: "#98D8C8",
  Salary: "#51CF66",
  Freelance: "#74C0FC",
  Investment: "#FFD43B",
};

export const ROLES = {
  ADMIN: "admin",
  VIEWER: "viewer",
};

// ─── TRANSACTION NAMES BY CATEGORY ───────────────────────────────────────────

const TRANSACTION_NAMES = {
  "Food & Dining": ["Swiggy Order", "Zomato", "Cafe Coffee Day", "Restaurant Bill", "BigBasket"],
  Transport: ["Ola Cab", "Metro Card Recharge", "Uber", "Bus Pass", "Rapido"],
  Housing: ["Rent Payment", "Society Maintenance", "House Cleaning"],
  Shopping: ["Amazon Order", "Flipkart", "D-Mart", "Big Bazaar", "Myntra"],
  Health: ["Apollo Pharmacy", "Fortis Hospital", "Lab Test", "Gym Membership"],
  Entertainment: ["Netflix", "BookMyShow", "Spotify Premium", "Prime Video"],
  Utilities: ["Electricity Bill", "Water Bill", "Jio Internet", "Gas Bill"],
  Salary: ["Monthly Salary", "Salary Credit", "Performance Bonus"],
  Freelance: ["Project Payment", "Consulting Fee", "Design Contract"],
  Investment: ["Mutual Fund Return", "Dividend Credit", "SIP Return"],
};

// ─── GENERATE MOCK TRANSACTIONS ───────────────────────────────────────────────

export const generateMockTransactions = (count = 60) => {
  const transactions = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const isIncome = Math.random() < 0.25;
    const incomeCategories = ["Salary", "Freelance", "Investment"];
    const expenseCategories = [
      "Food & Dining", "Transport", "Housing",
      "Shopping", "Health", "Entertainment", "Utilities",
    ];

    const availableCategories = isIncome ? incomeCategories : expenseCategories;
    const category = availableCategories[Math.floor(Math.random() * availableCategories.length)];

    const date = new Date(now);
    date.setDate(date.getDate() - Math.floor(Math.random() * 90));

    const baseAmounts = {
      Salary: 4800, Freelance: 1200, Investment: 340,
      "Food & Dining": 65, Transport: 35, Housing: 1200,
      Shopping: 120, Health: 80, Entertainment: 55, Utilities: 95,
    };

    const base = baseAmounts[category] || 100;
    const amount = parseFloat((base * (0.7 + Math.random() * 0.6)).toFixed(2));
    const names = TRANSACTION_NAMES[category] || ["Transaction"];

    transactions.push({
      id: i + 1,
      date: date.toISOString().split("T")[0],
      name: names[Math.floor(Math.random() * names.length)],
      category,
      type: isIncome ? "income" : "expense",
      amount,
      status: Math.random() > 0.1 ? "completed" : "pending",
    });
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};
