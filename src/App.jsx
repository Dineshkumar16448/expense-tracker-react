import { useState, useEffect, useMemo } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import CategoryChart from "./components/CategoryChart";
import TransactionList from "./components/TransactionList";

const defaultTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

export default function App() {
  const [transactions, setTransactions] = useLocalStorage("selavu-transactions", []);
  const [theme, setTheme] = useLocalStorage("selavu-theme", defaultTheme);
  const [editing, setEditing] = useState(null);
  const [month, setMonth] = useState("all");
  const [type, setType] = useState("all");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const months = useMemo(() => {
    const year = new Date().getFullYear();
    const keys = new Set();
    for (let m = 1; m <= 12; m++) keys.add(`${year}-${String(m).padStart(2, "0")}`);
    transactions.forEach((t) => keys.add(t.date.slice(0, 7)));
    return [...keys].sort().reverse().map((key) => {
      const [y, m] = key.split("-").map(Number);
      return {
        key,
        label: new Date(y, m - 1, 1).toLocaleString("en-IN", { month: "long", year: "numeric" }),
      };
    });
  }, [transactions]);

  const monthData = useMemo(
    () => transactions.filter((t) => month === "all" || t.date.startsWith(month)),
    [transactions, month]
  );

  const total = (kind) =>
    monthData.filter((t) => t.type === kind).reduce((sum, t) => sum + t.amount, 0);

  const shown = monthData
    .filter((t) => type === "all" || t.type === type)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

  const handleSave = (data) => {
    if (editing) {
      setTransactions(transactions.map((t) => (t.id === editing.id ? { ...t, ...data } : t)));
      setEditing(null);
    } else {
      setTransactions([...transactions, { ...data, id: Date.now() }]);
    }
  };

  const handleDelete = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
    if (editing && editing.id === id) setEditing(null);
  };

  const handleEdit = (t) => {
    setEditing(t);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExport = () => {
    if (!monthData.length) return;
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = [["Date", "Title", "Type", "Category", "Amount"]].concat(
      monthData.map((t) => [t.date, t.title, t.type, t.category, t.amount])
    );
    const csv = rows.map((r) => r.map(esc).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <main className="app">
      <header className="top">
        <div>
          <h1>Selavu</h1>
          <p>Unga selavu, unga kanakku.</p>
        </div>
        <button
          className="ghost theme-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      <Summary income={total("income")} expense={total("expense")} />

      <TransactionForm
        key={editing ? editing.id : "new"}
        editing={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      <CategoryChart transactions={monthData} theme={theme} />

      <TransactionList
        items={shown}
        months={months}
        month={month}
        onMonth={setMonth}
        type={type}
        onType={setType}
        onExport={handleExport}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </main>
  );
}