import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { rupee } from "../utils";

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ["#1fa396", "#e07a3f", "#3b82c4", "#c8402f", "#8a5fbf", "#d4a72c", "#6a7b79"];

export default function CategoryChart({ transactions, theme }) {
  const totals = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });
  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  if (entries.length === 0) {
    return (
      <section className="panel">
        <h2>Expense by category</h2>
        <p className="empty">Expense add pannunga, chart inga varum.</p>
      </section>
    );
  }

  const data = {
    labels: entries.map(([cat]) => cat),
    datasets: [
      {
        data: entries.map(([, val]) => val),
        backgroundColor: entries.map((_, i) => COLORS[i % COLORS.length]),
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
  position: "right",
  labels: {
    color: theme === "dark" ? "#e6efed" : "#1d2b2a",
    font: { size: 14 },
    padding: 16,
    boxWidth: 18,
  },
},
      tooltip: {
        callbacks: { label: (ctx) => ` ${ctx.label}: ${rupee(ctx.parsed)}` },
      },
    },
  };

  return (
    <section className="panel">
      <h2>Expense by category</h2>
      <div className="chart-box">
        <Doughnut data={data} options={options} />
      </div>
    </section>
  );
}