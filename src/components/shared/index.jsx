// ─── BUTTON ───────────────────────────────────────────────────────────────────

export function Button({ children, variant = "primary", size = "md", onClick, style = {}, disabled }) {
  const base = {
    border: "none", borderRadius: 8, cursor: disabled ? "default" : "pointer",
    fontFamily: "var(--font-mono)", letterSpacing: "0.05em",
    transition: "all 0.15s", display: "inline-flex", alignItems: "center",
    gap: 6, opacity: disabled ? 0.5 : 1,
  };

  const sizes = {
    sm: { padding: "6px 12px", fontSize: 11 },
    md: { padding: "9px 18px", fontSize: 12 },
    lg: { padding: "12px 24px", fontSize: 13 },
  };

  const variants = {
    primary:  { background: "var(--accent)", color: "#fff" },
    secondary:{ background: "var(--bg-surface)", border: "1px solid var(--border)", color: "var(--text-secondary)" },
    danger:   { background: "rgba(255,107,107,0.12)", border: "1px solid rgba(255,107,107,0.25)", color: "var(--red)" },
    ghost:    { background: "none", border: "none", color: "var(--text-secondary)", padding: "4px 8px" },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
    >
      {children}
    </button>
  );
}

// ─── INPUT ────────────────────────────────────────────────────────────────────

export function Input({ label, id, ...props }) {
  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid var(--border-strong)",
    borderRadius: 8,
    padding: "10px 14px",
    color: "#fff",
    fontSize: 13,
    fontFamily: "var(--font-mono)",
    outline: "none",
  };

  return (
    <div>
      {label && (
        <label htmlFor={id} style={{ display: "block", fontSize: 10, color: "var(--text-secondary)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>
          {label}
        </label>
      )}
      <input id={id} style={inputStyle} {...props} />
    </div>
  );
}

// ─── SELECT ───────────────────────────────────────────────────────────────────

export function Select({ label, id, children, ...props }) {
  const selectStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid var(--border-strong)",
    borderRadius: 8,
    padding: "10px 14px",
    color: "#fff",
    fontSize: 13,
    fontFamily: "var(--font-mono)",
    outline: "none",
    cursor: "pointer",
  };

  return (
    <div>
      {label && (
        <label htmlFor={id} style={{ display: "block", fontSize: 10, color: "var(--text-secondary)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>
          {label}
        </label>
      )}
      <select id={id} style={selectStyle} {...props}>
        {children}
      </select>
    </div>
  );
}

// ─── MODAL ────────────────────────────────────────────────────────────────────

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
        zIndex: 1000, display: "flex", alignItems: "center",
        justifyContent: "center", backdropFilter: "blur(8px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg-modal)",
          border: "1px solid var(--accent-border)",
          borderRadius: 20, padding: 32,
          width: 440, maxWidth: "92vw",
        }}
      >
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "#fff", marginBottom: 24 }}>
          {title}
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── EMPTY STATE ──────────────────────────────────────────────────────────────

export function EmptyState({ icon = "🔍", title = "Nothing here", subtitle }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>{icon}</div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 16, color: "var(--text-secondary)", marginBottom: 6 }}>{title}</div>
      {subtitle && <div style={{ fontSize: 12 }}>{subtitle}</div>}
    </div>
  );
}

// ─── DELTA BADGE ─────────────────────────────────────────────────────────────

export function DeltaBadge({ value, label }) {
  const isPositive = value >= 0;
  return (
    <div style={{ marginTop: 6, fontSize: 11, color: isPositive ? "var(--green)" : "var(--red)", fontFamily: "var(--font-mono)" }}>
      {isPositive ? "▲" : "▼"} {Math.abs(value).toFixed(1)}% {label}
    </div>
  );
}

// ─── SECTION HEADER ──────────────────────────────────────────────────────────

export function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 3 }}>{title}</div>
      {subtitle && <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{subtitle}</div>}
    </div>
  );
}
