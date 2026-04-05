import { useMemo, useState } from "react";
import { useAppContext, ACTIONS } from "../context/AppContext";
import {
  computeTotals,
  getMonthlyBreakdown,
  getCategoryBreakdown,
  applyFilters,
  percentChange,
} from "../utils/helpers";

// ─── useTransactions ──────────────────────────────────────────────────────────
// Access and mutate the transactions list

export function useTransactions() {
  const { state, dispatch } = useAppContext();

  const addTransaction = (txn) => {
    dispatch({
      type: ACTIONS.ADD_TRANSACTION,
      payload: { ...txn, id: Date.now(), amount: parseFloat(txn.amount) },
    });
  };

  const updateTransaction = (txn) => {
    dispatch({
      type: ACTIONS.UPDATE_TRANSACTION,
      payload: { ...txn, amount: parseFloat(txn.amount) },
    });
  };

  const deleteTransaction = (id) => {
    dispatch({ type: ACTIONS.DELETE_TRANSACTION, payload: id });
  };

  return {
    transactions: state.transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };
}

// ─── useFilters ───────────────────────────────────────────────────────────────
// Filter state and the filtered+sorted transaction list

export function useFilters() {
  const { state, dispatch } = useAppContext();

  const setFilter = (update) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: update });
  };

  const resetFilters = () => {
    dispatch({ type: ACTIONS.RESET_FILTERS });
  };

  const filteredTransactions = useMemo(
    () => applyFilters(state.transactions, state.filters),
    [state.transactions, state.filters]
  );

  return {
    filters: state.filters,
    setFilter,
    resetFilters,
    filteredTransactions,
    totalCount: state.transactions.length,
    filteredCount: filteredTransactions.length,
  };
}

// ─── useFinancialSummary ──────────────────────────────────────────────────────
// Derived summary stats for the dashboard

export function useFinancialSummary() {
  const { state } = useAppContext();
  const { transactions } = state;

  return useMemo(() => {
    const totals = computeTotals(transactions);
    const monthly = getMonthlyBreakdown(transactions);
    const categories = getCategoryBreakdown(transactions);

    const thisMonth = monthly[monthly.length - 1] || { income: 0, expenses: 0 };
    const lastMonth = monthly[monthly.length - 2] || { income: 0, expenses: 0 };

    return {
      ...totals,
      monthly,
      categories,
      thisMonth,
      lastMonth,
      incomeChange: percentChange(thisMonth.income, lastMonth.income),
      expenseChange: percentChange(thisMonth.expenses, lastMonth.expenses),
      topCategory: categories[0] || null,
      avgTransaction:
        transactions.length > 0
          ? transactions.reduce((s, t) => s + t.amount, 0) / transactions.length
          : 0,
    };
  }, [transactions]);
}

// ─── useRole ──────────────────────────────────────────────────────────────────
// Role management

export function useRole() {
  const { state, dispatch } = useAppContext();

  const setRole = (role) => {
    dispatch({ type: ACTIONS.SET_ROLE, payload: role });
  };

  return { role: state.role, setRole, isAdmin: state.role === "admin" };
}

// ─── useTab ───────────────────────────────────────────────────────────────────
// Active navigation tab

export function useTab() {
  const { state, dispatch } = useAppContext();

  const setTab = (tab) => {
    dispatch({ type: ACTIONS.SET_TAB, payload: tab });
  };

  return { activeTab: state.activeTab, setTab };
}

// ─── useModal ─────────────────────────────────────────────────────────────────
// Reusable modal open/close state with optional edit payload

export function useModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const openAdd = () => { setEditData(null); setIsOpen(true); };
  const openEdit = (data) => { setEditData(data); setIsOpen(true); };
  const close = () => { setIsOpen(false); setEditData(null); };

  return { isOpen, editData, openAdd, openEdit, close };
}
