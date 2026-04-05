import { useState, useEffect } from "react";
import { Modal, Input, Select, Button } from "../shared";
import { CATEGORIES, CATEGORY_ICONS } from "../../data/mockData";

const EMPTY_FORM = {
  name: "",
  category: "Food & Dining",
  type: "expense",
  amount: "",
  date: new Date().toISOString().split("T")[0],
  status: "completed",
};

export function TransactionModal({ isOpen, onClose, onSave, editData }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Populate form when editing
  useEffect(() => {
    if (editData) {
      setForm({ ...editData, amount: String(editData.amount) });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editData, isOpen]);

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim())   errs.name   = "Name is required";
    if (!form.amount || isNaN(+form.amount) || +form.amount <= 0)
                              errs.amount = "Enter a valid amount";
    if (!form.date)           errs.date   = "Date is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({ ...form, id: editData?.id });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editData ? "Edit Transaction" : "New Transaction"}>
      <div style={{ display: "grid", gap: 14 }}>
        <div>
          <Input label="Transaction Name" id="f-name" value={form.name} onChange={set("name")} placeholder="e.g. Grocery Shopping" />
          {errors.name && <ErrorMsg>{errors.name}</ErrorMsg>}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <Input label="Amount (₹)" id="f-amount" type="number" value={form.amount} onChange={set("amount")} placeholder="0.00" />
            {errors.amount && <ErrorMsg>{errors.amount}</ErrorMsg>}
          </div>
          <div>
            <Input label="Date" id="f-date" type="date" value={form.date} onChange={set("date")} />
            {errors.date && <ErrorMsg>{errors.date}</ErrorMsg>}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Select label="Type" id="f-type" value={form.type} onChange={set("type")}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </Select>

          <Select label="Status" id="f-status" value={form.status} onChange={set("status")}>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </Select>
        </div>

        <Select label="Category" id="f-cat" value={form.category} onChange={set("category")}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>
          ))}
        </Select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 22 }}>
        <Button onClick={handleSave} size="lg" style={{ justifyContent: "center" }}>
          {editData ? "Save Changes" : "Add Transaction"}
        </Button>
        <Button onClick={onClose} variant="secondary" size="lg" style={{ justifyContent: "center" }}>
          Cancel
        </Button>
      </div>
    </Modal>
  );
}

function ErrorMsg({ children }) {
  return (
    <div style={{ fontSize: 10, color: "var(--red)", marginTop: 4, fontFamily: "var(--font-mono)" }}>
      {children}
    </div>
  );
}
