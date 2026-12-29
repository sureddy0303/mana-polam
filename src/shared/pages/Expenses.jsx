import React, { useMemo, useState } from "react";
import {
  Plus,
  Trash2,
  Search,
  SlidersHorizontal,
  CalendarDays,
  Wallet,
} from "lucide-react";
import { Button } from "../../components/FormControls.jsx";
import "./Expenses.css";

const money = (value) =>
  `₹${(Number(value) || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const getCategory = (expense) => {
  if (expense.category) return expense.category;
  const value =
    `${expense.name || ""} ${expense.description || ""}`.toLowerCase();
  if (value.includes("seed") || value.includes("nursery"))
    return "Seeds & nursery";
  if (
    value.includes("fertil") ||
    value.includes("manure") ||
    value.includes("input")
  )
    return "Fertilizers";
  if (value.includes("pest") || value.includes("spray"))
    return "Pesticides & crop protection";
  if (
    value.includes("labour") ||
    value.includes("labor") ||
    value.includes("worker")
  )
    return "Labour";
  if (
    value.includes("irrig") ||
    value.includes("water") ||
    value.includes("electric")
  )
    return "Irrigation & electricity";
  if (value.includes("transport")) return "Transport";
  if (value.includes("harvest")) return "Harvesting";
  return "Other";
};
const dateLabel = (value) => {
  if (!value) return "—";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

export default function Expenses({
  expenses = [],
  setExpenses,
  setForm,
  setModal,
  totalExpense = 0,
  revenue = 0,
  profit = 0,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [period, setPeriod] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(expenses.map(getCategory))],
    [expenses],
  );
  const filteredExpenses = useMemo(() => {
    const query = search.trim().toLowerCase();
    const now = new Date();
    return expenses
      .filter((item) => {
        const cat = getCategory(item);
        const searchable = [item.name, item.description, item.date, cat]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        const date = item.date ? new Date(`${item.date}T00:00:00`) : null;
        const validDate = date && !Number.isNaN(date.getTime());
        const dateMatch =
          period === "All" ||
          (validDate &&
            (period === "This month"
              ? date.getMonth() === now.getMonth() &&
                date.getFullYear() === now.getFullYear()
              : date.getFullYear() === now.getFullYear()));
        return (
          (!query || searchable.includes(query)) &&
          (category === "All" || cat === category) &&
          dateMatch
        );
      })
      .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  }, [expenses, search, category, period]);

  const filteredTotal = filteredExpenses.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0,
  );
  const addExpense = () => {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    setForm({
      name: "",
      category: "Seeds & nursery",
      quantity: "",
      unit: "Kg",
      amount: "",
      date: localDate,
      description: "",
    });
    setModal("expense");
  };
  const deleteExpense = (id) => {
    if (
      window.confirm("Delete this farm expense record? / ఈ ఖర్చును తొలగించాలా?")
    ) {
      setExpenses((old) => old.filter((item) => item.id !== id));
    }
  };

  return (
    <section className="mp-card mp-content-card expenses-page">
      <div className="workspace-heading">
        <div>
          <h1>Expenses &amp; Finance</h1>
          <p>
            Track the money spent on your farm. / మీ పొలం ఖర్చులను నమోదు చేయండి.
          </p>
        </div>
        <Button onClick={addExpense}>
          <Plus size={17} /> Add expense
        </Button>
      </div>

      <div className="metric-grid">
        <article className="metric">
          <span className="metric-icon">
            <Wallet size={19} />
          </span>
          <div>
            <small>Total expenses</small>
            <b>{money(totalExpense)}</b>
            <span>Recorded farm costs</span>
          </div>
        </article>
        <article className="metric">
          <span className="metric-icon metric-symbol">↗</span>
          <div>
            <small>Sales revenue</small>
            <b>{money(revenue)}</b>
            <span>Income from crop sales</span>
          </div>
        </article>
        <article className="metric">
          <span className="metric-icon metric-symbol">₹</span>
          <div>
            <small>Net recorded</small>
            <b
              className={
                Number(profit) < 0 ? "negative-value" : "positive-value"
              }
            >
              {money(profit)}
            </b>
            <span>
              {Number(profit) < 0
                ? "Expenses exceed income"
                : "Income minus expenses"}
            </span>
          </div>
        </article>
      </div>

      <section className="expense-history-panel">
        <div className="expense-history-heading">
          <div>
            <h2>Expense Records</h2>
            <p>Review and manage your farm spending.</p>
          </div>
          <span className="expense-record-count">
            {filteredExpenses.length} records
          </span>
        </div>
        <div className="expense-toolbar">
          <label className="expense-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search item or category..."
              aria-label="Search expenses"
            />
          </label>
          <label className="expense-select">
            <SlidersHorizontal size={16} />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All categories" : item}
                </option>
              ))}
            </select>
          </label>
          <label className="expense-select">
            <CalendarDays size={16} />
            <select value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option value="All">All dates</option>
              <option value="This month">This month</option>
              <option value="This year">This year</option>
            </select>
          </label>
        </div>
        <div className="expense-table-scroll">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Item / Expense</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Notes</th>
                <th className="expense-amount-cell">Amount</th>
                <th className="expense-action-cell">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((item) => (
                <tr key={item.id}>
                  <td>
                    <span className="expense-date-cell">
                      <CalendarDays size={14} />
                      {dateLabel(item.date)}
                    </span>
                  </td>
                  <td className="expense-name-cell">
                    {item.name || "Farm expense"}
                  </td>
                  <td>
                    <span className="expense-category-badge">
                      {getCategory(item)}
                    </span>
                  </td>
                  <td>
                    {item.quantity !== "" && item.quantity != null
                      ? `${item.quantity} ${item.unit || ""}`
                      : "—"}
                  </td>
                  <td className="expense-notes-cell">
                    {item.description || "—"}
                  </td>
                  <td className="expense-amount-cell">{money(item.amount)}</td>
                  <td className="expense-action-cell">
                    <button
                      type="button"
                      className="expense-delete-button"
                      onClick={() => deleteExpense(item.id)}
                      title="Delete expense"
                      aria-label="Delete expense"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredExpenses.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="expense-empty-state">
                      <Wallet size={28} />
                      <h3>No expense records found</h3>
                      <p>Change the filters or add your first farm expense.</p>
                      <Button onClick={addExpense}>
                        <Plus size={16} /> Add expense
                      </Button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
            {filteredExpenses.length > 0 && (
              <tfoot>
                <tr>
                  <td colSpan="5">Total for displayed records</td>
                  <td className="expense-amount-cell">
                    {money(filteredTotal)}
                  </td>
                  <td />
                </tr>
              </tfoot>
            )}
          </table>
        </div>
        <div className="expense-table-footer">
          <span>
            Showing {filteredExpenses.length} of {expenses.length} records
          </span>
          <span>All amounts are in Indian Rupees (₹)</span>
        </div>
      </section>
    </section>
  );
}
