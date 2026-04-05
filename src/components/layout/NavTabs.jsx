import { useTab } from "../../hooks";

const TABS = [
  { id: "overview",      label: "Overview" },
  { id: "transactions",  label: "Transactions" },
  { id: "insights",      label: "Insights" },
];

export function NavTabs() {
  const { activeTab, setTab } = useTab();

  return (
    <nav style={{
      display: "flex",
      gap: 6,
      padding: "0 32px",
      marginTop: 24,
      borderBottom: "1px solid var(--border)",
      paddingBottom: 16,
    }}>
      {TABS.map(({ id, label }) => (
        <TabButton
          key={id}
          label={label}
          isActive={activeTab === id}
          onClick={() => setTab(id)}
        />
      ))}
    </nav>
  );
}

function TabButton({ label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: isActive ? "rgba(124,58,237,0.18)" : "none",
        border: isActive ? "1px solid rgba(124,58,237,0.3)" : "1px solid transparent",
        borderRadius: 8,
        padding: "9px 18px",
        color: isActive ? "#a78bfa" : "var(--text-muted)",
        cursor: "pointer",
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        transition: "all 0.18s",
      }}
    >
      {label}
    </button>
  );
}
