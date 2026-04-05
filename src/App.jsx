import { AppProvider } from "./context/AppContext";
import { Header } from "./components/layout/Header";
import { NavTabs } from "./components/layout/NavTabs";
import { OverviewTab } from "./components/overview/OverviewTab";
import { TransactionsTab } from "./components/transactions/TransactionsTab";
import { InsightsTab } from "./components/insights/InsightsTab";
import { TransactionModal } from "./components/transactions/TransactionModal";
import { useTab, useModal, useTransactions } from "./hooks";
import "./styles/globals.css";

// ─── APP SHELL ────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
// Separated from App so it can consume context hooks

function Dashboard() {
  const { activeTab } = useTab();
  const modal = useModal();
  const { addTransaction, updateTransaction } = useTransactions();

  const handleSave = (form) => {
    if (form.id) {
      updateTransaction(form);
    } else {
      addTransaction(form);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      <Header onAddClick={modal.openAdd} />
      <NavTabs />

      <main style={{ padding: "24px 32px 48px" }}>
        {activeTab === "overview"      && <OverviewTab />}
        {activeTab === "transactions"  && <TransactionsTab onEdit={modal.openEdit} />}
        {activeTab === "insights"      && <InsightsTab />}
      </main>

      <TransactionModal
        isOpen={modal.isOpen}
        onClose={modal.close}
        onSave={handleSave}
        editData={modal.editData}
      />
    </div>
  );
}
