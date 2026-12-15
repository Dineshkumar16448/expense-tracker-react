import { useState } from "react";
import { CATEGORIES, todayStr } from "../utils";

const emptyForm = () => ({
  title: "",
  amount: "",
  type: "expense",
  category: "Food",
  date: todayStr(),
});

export default function TransactionForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    editing ? { ...editing, amount: String(editing.amount) } : emptyForm()
  );
  const [error, setError] = useState("");

 const handleChange = (e) => {
  setError("");
  setForm({ ...form, [e.target.name]: e.target.value });
};

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    const amount = Number(form.amount);

    if (!title) return setError("Title ezhudhunga.");
    if (!amount || amount <= 0) return setError("Sariyaana amount podunga.");

    setError("");
    onSave({ ...form, title, amount, date: form.date || todayStr() });
    if (!editing) setForm(emptyForm());
  };

  return (
    <section className="panel">
      <h2>{editing ? "Edit transaction" : "Add transaction"}</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input name="title" type="text" placeholder="Title (e.g. Biriyani)"
          value={form.title} onChange={handleChange} />
        <input name="amount" type="number" min="1" placeholder="Amount ₹"
          value={form.amount} onChange={handleChange} />
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input name="date" type="date" value={form.date} onChange={handleChange} />
        <button type="submit">{editing ? "Update" : "Add"}</button>
        {editing && (
          <button type="button" className="ghost cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </form>
      {error && <p className="error">{error}</p>}
    </section>
  );
}