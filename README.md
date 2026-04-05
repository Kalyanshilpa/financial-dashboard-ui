# FinFlow – Finance Dashboard UI

A clean, interactive finance dashboard built with React. Submitted for the Frontend Developer Intern assignment.

---

## Quick Start

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`

---

## Project Structure

```
src/
├── main.jsx                        # App entry point
├── App.jsx                         # Root component + Dashboard shell
│
├── data/
│   └── mockData.js                 # Constants (categories, colors, icons) + mock data generator
│
├── utils/
│   └── helpers.js                  # Pure utility functions:
│                                   #   formatCurrency, formatCurrencyShort
│                                   #   computeTotals, getMonthlyBreakdown
│                                   #   getCategoryBreakdown, applyFilters
│                                   #   percentChange, exportToCSV, storage
│
├── context/
│   └── AppContext.jsx              # Global state via useReducer + Context API
│                                   #   Actions: SET_TRANSACTIONS, ADD, UPDATE,
│                                   #            DELETE, SET_ROLE, SET_FILTER,
│                                   #            RESET_FILTERS, SET_TAB
│
├── hooks/
│   └── index.js                   # Custom hooks (consume context, return clean APIs):
│                                   #   useTransactions   – CRUD operations
│                                   #   useFilters        – filter state + filtered list
│                                   #   useFinancialSummary – derived stats (memoized)
│                                   #   useRole           – role management
│                                   #   useTab            – active tab
│                                   #   useModal          – open/close + edit payload
│
├── styles/
│   └── globals.css                # CSS variables, reset, utility classes
│
└── components/
    ├── shared/
    │   └── index.jsx              # Reusable UI: Button, Input, Select, Modal,
    │                              #              EmptyState, DeltaBadge, SectionHeader
    │
    ├── layout/
    │   ├── Header.jsx             # Sticky header: logo, role selector, action buttons
    │   └── NavTabs.jsx            # Overview / Transactions / Insights tabs
    │
    ├── overview/
    │   └── OverviewTab.jsx        # Summary cards + Area chart + Pie chart + Bar chart
    │
    ├── transactions/
    │   ├── TransactionsTab.jsx    # Composes filters + table
    │   ├── TransactionFilters.jsx # Search, type, category, sort controls
    │   ├── TransactionTable.jsx   # Table with row-level edit/delete (admin only)
    │   └── TransactionModal.jsx   # Add/Edit form modal with validation
    │
    └── insights/
        └── InsightsTab.jsx        # KPI cards + horizontal bar chart + monthly comparison
```

---

## Requirements Coverage

| Requirement                        | Implementation |
|------------------------------------|----------------|
| Summary cards (balance/income/exp) | `OverviewTab` → `SummaryCards` |
| Time-based visualization           | Area chart – monthly income vs expenses |
| Categorical visualization          | Pie chart + horizontal bar chart |
| Transaction list with date/amount/category/type | `TransactionTable` |
| Filtering                          | `TransactionFilters` – type, category, search |
| Sorting                            | Sort by date / amount / name, asc/desc |
| Role-based UI (Admin / Viewer)     | `useRole` hook; Admin sees edit/delete/add |
| Insights section                   | `InsightsTab` – top category, savings rate, monthly comparison |
| State management                   | `useReducer` + Context API (`AppContext`) |
| Responsive design                  | CSS grid with `repeat(auto-fit, ...)` |
| Empty/no-data states               | `EmptyState` component in table + charts |
| Data persistence                   | `localStorage` via `storage` util |
| CSV export                         | `exportToCSV` util, triggered from Header |
| Form validation                    | `TransactionModal` – required fields + type checks |

---

## Tech Stack

- **React 18** – UI + hooks
- **Vite** – dev server + bundler  
- **Recharts** – Area, Bar, Pie charts
- **CSS Variables** – theming (no CSS-in-JS library needed)
- **Context + useReducer** – state management (no Redux)

---

## Role Simulation

Switch roles via the dropdown in the top-right header:

- **Admin** – can add, edit, delete transactions; CSV export visible
- **Viewer** – read-only; no edit/delete buttons; no add/export buttons
