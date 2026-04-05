import { useRole, useTab } from "../../hooks";
import { ROLES } from "../../data/mockData";
import { Button } from "../shared";
import { exportToCSV } from "../../utils/helpers";
import { useTransactions } from "../../hooks";

export function Header({ onAddClick }) {
  const { role, setRole, isAdmin } = useRole();
  const { transactions } = useTransactions();

  return (
    <header style={{
      borderBottom: "1px solid var(--border)",
      padding: "0 32px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 64,
      position: "sticky",
      top: 0,
      background: "rgba(13,13,26,0.92)",
      backdropFilter: "blur(20px)",
      zIndex: 100,
    }}>
      <Logo />

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <RoleSelector role={role} onChange={setRole} />

        {isAdmin && (
          <>
            <Button onClick={onAddClick}>+ Add Transaction</Button>
            
          </>
        )}
      </div>
    </header>
  );
}

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{
        width: 34, height: 34, borderRadius: 10,
        background: "linear-gradient(135deg, var(--accent), #06b6d4)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 17, fontWeight: 700, color: "#fff",
      }}>
        ₹
      </div>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "#fff", letterSpacing: -0.5 }}>
          FinFlow
        </div>
        <div style={{ fontSize: 9, color: "var(--text-muted)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          Finance Dashboard
        </div>
      </div>
    </div>
  );
}

function RoleSelector({ role, onChange }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8,
      background: "var(--bg-surface)", border: "1px solid var(--border)",
      borderRadius: 8, padding: "6px 12px",
    }}>
      <span style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.1em" }}>ROLE</span>
      <select
        value={role}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background: "none", border: "none",
          color: role === ROLES.ADMIN ? "#a78bfa" : "var(--blue)",
          fontSize: 12, cursor: "pointer",
          fontFamily: "var(--font-mono)", outline: "none", fontWeight: 500,
        }}
      >
        <option value={ROLES.ADMIN}>Admin</option>
        <option value={ROLES.VIEWER}>Viewer</option>
      </select>
    </div>
  );
}
