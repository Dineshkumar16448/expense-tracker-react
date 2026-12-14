import { rupee } from "../utils";

export default function TransactionList({
  items, months, month, onMonth, type, onType, onExport, onEdit, onDelete,
}) {
  return (
    <section className="panel">
      <div className="list-head">
        <h2>Transactions</h2>
        <div className="tools">
          <select value={month} onChange={(e) => onMonth(e.target.value)}>
            <option value="all">All time</option>
            {months.map((m) => (
              <option key={m.key} value={m.key}>{m.label}</option>
            ))}
          </select>
          <select value={type} onChange={(e) => onType(e.target.value)}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <button className="ghost" onClick={onExport}>Export CSV</button>
        </div>
      </div>

      <ul>
        {items.map((t) => (
          <li key={t.id}>
            <div className="info">
              <strong>{t.title}</strong>
              <small>{t.category} • {t.date}</small>
            </div>
            <div className="right">
              <span className={t.type === "income" ? "green" : "red"}>
                {t.type === "income" ? "+" : "−"}{rupee(t.amount)}
              </span>
              <button className="edit" onClick={() => onEdit(t)} aria-label="Edit">✎</button>
              <button className="del" onClick={() => onDelete(t.id)} aria-label="Delete">✕</button>
            </div>
          </li>
        ))}
      </ul>

      {items.length === 0 && (
        <p className="empty">
          {month === "all"
            ? "Innum transaction illa. Mela oru entry add pannunga."
            : "Indha month-la transaction illa."}
        </p>
      )}
    </section>
  );
}