import { useFilters } from "../../hooks";
import { CATEGORIES, CATEGORY_ICONS } from "../../data/mockData";

export function TransactionFilters() {
  const { filters, setFilter, resetFilters } = useFilters();

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid var(--border-strong)",
    borderRadius: 8, padding: "8px 12px",
    color: "#fff", fontSize: 12,
    fontFamily: "var(--font-mono)", outline: "none",
    cursor: "pointer",
  };

  return (
    <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
      {/* Search */}
      <input
        placeholder="Search transactions…"
        value={filters.query}
        onChange={(e) => setFilter({ query: e.target.value })}
        style={{ ...inputStyle, flex: "1 1 200px", minWidth: 180 }}
      />

      {/* Type */}
      <select value={filters.type} onChange={(e) => setFilter({ type: e.target.value })} style={inputStyle}>
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category */}
      <select value={filters.category} onChange={(e) => setFilter({ category: e.target.value })} style={inputStyle}>
        <option value="all">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={filters.sortBy}
        onChange={(e) => setFilter({ sortBy: e.target.value })}
        style={inputStyle}
      >
        <option value="date">Sort: Date</option>
        <option value="amount">Sort: Amount</option>
        <option value="name">Sort: Name</option>
      </select>

      {/* Direction toggle */}
      <button
        onClick={() => setFilter({ sortDir: filters.sortDir === "asc" ? "desc" : "asc" })}
        style={{ ...inputStyle, cursor: "pointer" }}
      >
        {filters.sortDir === "desc" ? "↓ Desc" : "↑ Asc"}
      </button>

      {/* Reset */}
      <button
        onClick={resetFilters}
        style={{ ...inputStyle, color: "var(--text-muted)", fontSize: 11 }}
      >
        ✕ Reset
      </button>
    </div>
  );
}
