import {
  BarChart, Bar, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { useFinancialSummary } from "../../hooks";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../../data/mockData";
import { formatCurrency, formatCurrencyShort } from "../../utils/helpers";
import { SectionHeader } from "../shared";

// ─── INSIGHTS PAGE ────────────────────────────────────────────────────────────

export function InsightsTab() {
  const summary = useFinancialSummary();

  return (
    <div>
      <InsightCards summary={summary} />
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 18 }}>
        <CategoryBarChart data={summary.categories} />
        <MonthlyComparison monthly={summary.monthly} />
      </div>
    </div>
  );
}

// ─── INSIGHT METRIC CARDS ─────────────────────────────────────────────────────

function InsightCards({ summary }) {
  const { topCategory, savingsRate, thisMonth, expenseChange, avgTransaction } = summary;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>

      {/* Top Category */}
      <InsightCard title="Top Category">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
          <span style={{ fontSize: 26 }}>{topCategory ? CATEGORY_ICONS[topCategory.name] : "—"}</span>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#fff", fontSize: 15 }}>
              {topCategory?.name || "N/A"}
            </div>
            <div style={{ color: "var(--red)", fontSize: 12, marginTop: 2 }}>
              {topCategory ? formatCurrency(topCategory.value) : "—"}
            </div>
          </div>
        </div>
      </InsightCard>

      {/* Savings Rate */}
      <InsightCard title="Savings Rate">
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, letterSpacing: -1, color: "#fff", marginTop: 6 }}>
          {savingsRate.toFixed(1)}<span style={{ fontSize: 14, color: "var(--text-muted)" }}>%</span>
        </div>
        <SavingsBar rate={savingsRate} />
        <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 5 }}>
          {savingsRate >= 20 ? "✓ Healthy savings rate" : "⚠ Aim for 20%+"}
        </div>
      </InsightCard>

      {/* This Month */}
      <InsightCard title="This Month">
        <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
          <div>
            <div style={{ color: "var(--green)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>
              {formatCurrency(thisMonth?.income || 0)}
            </div>
            <div style={{ fontSize: 9, color: "var(--text-muted)", marginTop: 2 }}>Income</div>
          </div>
          <div>
            <div style={{ color: "var(--red)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>
              {formatCurrency(thisMonth?.expenses || 0)}
            </div>
            <div style={{ fontSize: 9, color: "var(--text-muted)", marginTop: 2 }}>Expenses</div>
          </div>
        </div>
      </InsightCard>

      {/* Avg Transaction */}
      <InsightCard title="Avg Transaction">
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#fff", fontSize: 20, marginTop: 6 }}>
          {formatCurrency(avgTransaction)}
        </div>
        <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 5 }}>
          {expenseChange > 0
            ? `▲ Expenses up ${expenseChange.toFixed(1)}%`
            : `▼ Expenses down ${Math.abs(expenseChange).toFixed(1)}%`}
        </div>
      </InsightCard>
    </div>
  );
}

function InsightCard({ title, children }) {
  return (
    <div className="surface" style={{ padding: 18 }}>
      <div className="label">{title}</div>
      {children}
    </div>
  );
}

function SavingsBar({ rate }) {
  const capped = Math.min(Math.max(rate, 0), 100);
  return (
    <div style={{ marginTop: 10, height: 5, background: "rgba(255,255,255,0.07)", borderRadius: 3, overflow: "hidden" }}>
      <div style={{
        height: "100%", width: `${capped}%`,
        background: rate >= 20 ? "var(--green)" : "var(--yellow)",
        borderRadius: 3, transition: "width 0.8s ease",
      }} />
    </div>
  );
}

// ─── CATEGORY BAR CHART ───────────────────────────────────────────────────────

function CategoryBarChart({ data }) {
  return (
    <div className="surface" style={{ padding: 22 }}>
      <SectionHeader title="Spending by Category" subtitle="Where your money goes" />
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
          <XAxis type="number" tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={formatCurrencyShort} />
          <YAxis type="category" dataKey="name" width={130} tick={tickStyle} axisLine={false} tickLine={false} />
          <Tooltip formatter={(v) => [formatCurrency(v), "Amount"]} contentStyle={tooltipStyle} />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {data.map((c, i) => (
              <Cell key={i} fill={CATEGORY_COLORS[c.name] || "#888"} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── MONTHLY COMPARISON ───────────────────────────────────────────────────────

function MonthlyComparison({ monthly }) {
  const recent = monthly.slice(-3).reverse();
  const maxInc = Math.max(...monthly.map((m) => m.income), 1);
  const maxExp = Math.max(...monthly.map((m) => m.expenses), 1);

  return (
    <div className="surface" style={{ padding: 22 }}>
      <SectionHeader title="Monthly Comparison" subtitle="Last 3 months" />
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {recent.map((m) => (
          <MonthBar key={m.key} month={m} maxInc={maxInc} maxExp={maxExp} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
        <Legend color="var(--green)" label="Income" />
        <Legend color="var(--red)"   label="Expenses" />
      </div>
    </div>
  );
}

function MonthBar({ month, maxInc, maxExp }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: "#aaa" }}>{month.label}</span>
        <span style={{ fontSize: 12, color: month.balance >= 0 ? "var(--green)" : "var(--red)" }}>
          {month.balance >= 0 ? "+" : ""}{formatCurrency(month.balance)}
        </span>
      </div>
      <ProgressBar value={month.income}   max={maxInc} color="var(--green)" />
      <div style={{ marginTop: 4 }} />
      <ProgressBar value={month.expenses} max={maxExp} color="var(--red)" />
    </div>
  );
}

function ProgressBar({ value, max, color }) {
  return (
    <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
      <div style={{
        height: "100%",
        width: `${((value / max) * 100).toFixed(1)}%`,
        background: color, borderRadius: 2,
      }} />
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 10, height: 4, background: color, borderRadius: 2 }} />
      <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{label}</span>
    </div>
  );
}

// ─── SHARED CHART STYLES ──────────────────────────────────────────────────────

const tickStyle = { fill: "#555", fontSize: 10, fontFamily: "DM Mono, monospace" };

const tooltipStyle = {
  background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 8, fontFamily: "DM Mono, monospace", fontSize: 11,
};
