import { useFilters, useTransactions } from "../../hooks";
import { TransactionFilters } from "./TransactionFilters";
import { TransactionTable } from "./TransactionTable";

export function TransactionsTab({ onEdit }) {
  const { filteredTransactions, filteredCount, totalCount } = useFilters();
  const { deleteTransaction } = useTransactions();

  return (
    <div>
      <TransactionFilters />

      <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 12 }}>
        Showing {filteredCount} of {totalCount} transactions
      </div>

      <TransactionTable
        transactions={filteredTransactions}
        onEdit={onEdit}
        onDelete={deleteTransaction}
      />
    </div>
  );
}
