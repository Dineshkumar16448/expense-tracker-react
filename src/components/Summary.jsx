import { rupee } from "../utils";

export default function Summary({ income, expense }) {
  return (
    <section className="summary">
      <div className="box balance">
        <span>Balance</span>
        <strong>{rupee(income - expense)}</strong>
      </div>
      <div className="box">
        <span>Income</span>
        <strong className="green">{rupee(income)}</strong>
      </div>
      <div className="box">
        <span>Expense</span>
        <strong className="red">{rupee(expense)}</strong>
      </div>
    </section>
  );
}