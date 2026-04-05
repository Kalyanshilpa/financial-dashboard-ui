import { CATEGORY_ICONS } from "../../data/mockData";
import { formatCurrency } from "../../utils/helpers";
import { useRole } from "../../hooks";
import { EmptyState, Button } from "../shared";

// ─── TRANSACTION TABLE ────────────────────────────────────────────────────────

export function TransactionTable({ transactions, onEdit, onDelete }) {
  const { isAdmin } = useRole();

  if (transactions.length === 0) {
    return (
      <div className="surface">
        <EmptyState
          icon="🔍"
          title="No transactions found"
          subtitle="Try adjusting your filters"
        />
      </div>
    );
  }

  return (
    <div className="surface" style={{ overflow: "hidden" }}>
      <TableHeader isAdmin={isAdmin} />
      {transactions.map((txn, i) => (
        <TransactionRow
          key={txn.id}
          txn={txn}
          isLast={i === transactions.length - 1}
          isAdmin={isAdmin}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

// ─── TABLE HEADER ─────────────────────────────────────────────────────────────

function TableHeader({ isAdmin }) {
  const cols = getGridCols(isAdmin);
  return (
    <div style={{
      display: "grid", gridTemplateColumns: cols,
      padding: "11px 20px",
      borderBottom: "1px solid var(--border)",
      fontSize: 9, color: "var(--text-muted)",
      letterSpacing: "0.1em", textTransform: "uppercase",
    }}>
      <span>Date</span>
      <span>Name</span>
      <span>Category</span>
      <span>Type</span>
      <span>Amount</span>
      <span>Status</span>
      {isAdmin && <span>Actions</span>}
    </div>
  );
}

// ─── TRANSACTION ROW ──────────────────────────────────────────────────────────

function TransactionRow({ txn, isLast, isAdmin, onEdit, onDelete }) {
  const cols = getGridCols(isAdmin);

  return (
    <div style={{
      display: "grid", gridTemplateColumns: cols,
      padding: "13px 20px",
      borderBottom: isLast ? "none" : "1px solid rgba(255,255,255,0.04)",
      alignItems: "center",
      transition: "background 0.12s",
      cursor: "default",
    }}
    onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.025)"}
    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
    >
      <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>{txn.date}</span>
      <span style={{ fontSize: 13, color: "#ddd" }}>{txn.name}</span>

      <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 13 }}>{CATEGORY_ICONS[txn.category]}</span>
        <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>{txn.category}</span>
      </span>

      <span>
        <span className={`pill pill--${txn.type}`}>{txn.type}</span>
      </span>

      <span style={{
        fontSize: 13, fontWeight: 600, letterSpacing: -0.3,
        color: txn.type === "income" ? "var(--green)" : "var(--red)",
      }}>
        {txn.type === "income" ? "+" : "-"}{formatCurrency(txn.amount)}
      </span>

      <span>
        <span className={`pill pill--${txn.status}`}>{txn.status}</span>
      </span>

      {isAdmin && (
        <div style={{ display: "flex", gap: 4 }}>
          <ActionButton color="#a78bfa" onClick={() => onEdit(txn)}>Edit</ActionButton>
          <ActionButton color="var(--red)"  onClick={() => onDelete(txn.id)}>Del</ActionButton>
        </div>
      )}
    </div>
  );
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function ActionButton({ children, color, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "none", border: "none", cursor: "pointer",
        padding: "3px 8px", borderRadius: 5,
        fontSize: 11, color, fontFamily: "var(--font-mono)",
        transition: "background 0.12s",
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
      onMouseLeave={(e) => e.currentTarget.style.background = "none"}
    >
      {children}
    </button>
  );
}

const getGridCols = (isAdmin) =>
  `100px 1fr 160px 100px 120px 100px${isAdmin ? " 110px" : ""}`;
