import { createContext, useContext, useReducer, useEffect } from "react";
import { generateMockTransactions } from "../data/mockData";
import { storage } from "../utils/helpers";
import { ROLES } from "../data/mockData";

// ─── INITIAL STATE ────────────────────────────────────────────────────────────

const initialState = {
  transactions: [],
  role: ROLES.ADMIN,
  filters: {
    type: "all",
    category: "all",
    query: "",
    sortBy: "date",
    sortDir: "desc",
  },
  activeTab: "overview",
};

// ─── ACTION TYPES ─────────────────────────────────────────────────────────────

export const ACTIONS = {
  SET_TRANSACTIONS: "SET_TRANSACTIONS",
  ADD_TRANSACTION: "ADD_TRANSACTION",
  UPDATE_TRANSACTION: "UPDATE_TRANSACTION",
  DELETE_TRANSACTION: "DELETE_TRANSACTION",
  SET_ROLE: "SET_ROLE",
  SET_FILTER: "SET_FILTER",
  RESET_FILTERS: "RESET_FILTERS",
  SET_TAB: "SET_TAB",
};

// ─── REDUCER ──────────────────────────────────────────────────────────────────

function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_TRANSACTIONS:
      return { ...state, transactions: action.payload };

    case ACTIONS.ADD_TRANSACTION:
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case ACTIONS.UPDATE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case ACTIONS.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    case ACTIONS.SET_ROLE:
      return { ...state, role: action.payload };

    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case ACTIONS.RESET_FILTERS:
      return { ...state, filters: initialState.filters };

    case ACTIONS.SET_TAB:
      return { ...state, activeTab: action.payload };

    default:
      return state;
  }
}

// ─── CONTEXT ──────────────────────────────────────────────────────────────────

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load persisted transactions on mount
  useEffect(() => {
    const saved = storage.get("finflow_transactions");
    const transactions = saved || generateMockTransactions(60);
    dispatch({ type: ACTIONS.SET_TRANSACTIONS, payload: transactions });
  }, []);

  // Persist transactions on every change
  useEffect(() => {
    if (state.transactions.length > 0) {
      storage.set("finflow_transactions", state.transactions);
    }
  }, [state.transactions]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── HOOK ─────────────────────────────────────────────────────────────────────

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
