import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { useFinancialSummary } from "../../hooks";
import { CATEGORY_COLORS } from "../../data/mockData";
import { formatCurrency, formatCurrencyShort } from "../../utils/helpers";
import { DeltaBadge, SectionHeader } from "../shared";

// ─── OVERVIEW PAGE ────────────────────────────────────────────────────────────

export function OverviewTab() {
  const summary = useFinancialSummary();

  return (
    <div>
      <SummaryCards summary={summary} />
      <ChartsRow summary={summary} />
      <NetBalanceChart data={summary.monthly} />
    </div>
  );
}

// ─── SUMMARY CARDS ────────────────────────────────────────────────────────────

function SummaryCards({ summary }) {
  const cards = [
    { label: "Net Balance",   value: summary.balance,     icon: "💰", accent: "#7C3AED" },
    { label: "Total Income",  value: summary.income,      icon: "📥", accent: "#51CF66", delta: summary.incomeChange },
    { label: "Total Expenses",value: summary.expenses,    icon: "📤", accent: "#FF6B6B", delta: summary.expenseChange },
    { label: "Avg Transaction",value: summary.avgTransaction, icon: "📊", accent: "#FFD43B" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
      {cards.map((card) => (
        <SummaryCard key={card.label} {...card} />
      ))}
    </div>
  );
}

function SummaryCard({ label, value, icon, accent, delta }) {
  return (
    <div style={{
      background: "var(--bg-surface)", border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)", padding: "18px 22px",
      position: "relative", overflow: "hidden",
    }}>
      {/* Accent glow corner */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: 70, height: 70, background: accent,
        borderRadius: "0 var(--radius-lg) 0 70px", opacity: 0.12,
      }} />

      <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
      <div className="label" style={{ marginBottom: 5 }}>{label}</div>
      <div className="display-value" style={{ fontSize: 20 }}>
        {formatCurrency(value)}
      </div>
      {delta !== undefined && (
        <DeltaBadge value={delta} label="vs last month" />
      )}
    </div>
  );
}

// ─── CHARTS ROW ───────────────────────────────────────────────────────────────

function ChartsRow({ summary }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 18, marginBottom: 18 }}>
      <BalanceTrendChart data={summary.monthly} />
      <SpendingPieChart data={summary.categories} />
    </div>
  );
}

// ─── BALANCE TREND (AREA CHART) ───────────────────────────────────────────────

function BalanceTrendChart({ data }) {
  return (
    <div className="surface" style={{ padding: 22 }}>
      <SectionHeader title="Balance Trend" subtitle="Monthly income vs expenses" />
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#51CF66" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#51CF66" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#FF6B6B" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="label" tick={tickStyle} axisLine={false} tickLine={false} />
          <YAxis tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={formatCurrencyShort} />
          <Tooltip content={<ChartTooltip />} />
          <Area type="monotone" dataKey="income"   name="Income"   stroke="#51CF66" fill="url(#gradIncome)"   strokeWidth={2} dot={false} />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#FF6B6B" fill="url(#gradExpenses)" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── SPENDING PIE CHART ───────────────────────────────────────────────────────

function SpendingPieChart({ data }) {
  const top6 = data.slice(0, 6);

  return (
    <div className="surface" style={{ padding: 22 }}>
      <SectionHeader title="Spending Breakdown" subtitle="By category" />
      <ResponsiveContainer width="100%" height={170}>
        <PieChart>
          <Pie data={top6} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
            {top6.map((entry, i) => (
              <Cell key={i} fill={CATEGORY_COLORS[entry.name] || "#888"} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>

      <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: 10 }}>
        {top6.slice(0, 5).map((c) => (
          <div key={c.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <div style={{ width: 7, height: 7, borderRadius: 2, background: CATEGORY_COLORS[c.name] || "#888" }} />
              <span style={{ fontSize: 10, color: "var(--text-secondary)" }}>{c.name}</span>
            </div>
            <span style={{ fontSize: 10, color: "#ccc" }}>{formatCurrency(c.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── NET BALANCE BAR CHART ────────────────────────────────────────────────────

function NetBalanceChart({ data }) {
  return (
    <div className="surface" style={{ padding: 22 }}>
      <SectionHeader title="Monthly Net Balance" subtitle="Income minus expenses per month" />
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="label" tick={tickStyle} axisLine={false} tickLine={false} />
          <YAxis tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={formatCurrencyShort} />
          <Tooltip content={<ChartTooltip />} />
          <Bar dataKey="balance" name="Net Balance" radius={[4, 4, 0, 0]}>
            {data.map((m, i) => (
              <Cell key={i} fill={m.balance >= 0 ? "#51CF66" : "#FF6B6B"} fillOpacity={0.8} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── CHART HELPERS ────────────────────────────────────────────────────────────

const tickStyle = { fill: "#555", fontSize: 10, fontFamily: "DM Mono, monospace" };

const tooltipStyle = {
  background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 10, fontFamily: "DM Mono, monospace", fontSize: 11,
};

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ ...tooltipStyle, padding: "10px 14px" }}>
      <div style={{ color: "#888", marginBottom: 6, fontSize: 11 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: {formatCurrency(p.value)}
        </div>
      ))}
    </div>
  );
}
