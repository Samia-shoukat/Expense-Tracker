import { useState, useEffect } from "react";
import { getBudgetStatus, createBudget, updateBudget, getBudgets } from "../api/budgets";
import { formatCurrency } from "../utils/format";

function BudgetPanel({ refreshKey }) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;   // JavaScript mein month 0 se shuru hota hai

  const [status, setStatus] = useState(null);
  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const loadStatus = async () => {
    try {
      const data = await getBudgetStatus(year, month);
      setStatus(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Jab expenses badlein, budget status dobara load karo
  useEffect(() => {
    loadStatus();
  }, [refreshKey]);

  const handleSave = async () => {
    setError("");
    const amount = Number(input);

    if (!amount || amount <= 0) {
      setError("Amount must be greater than zero");
      return;
    }

    try {
      // Pehle dekho ke is mahine ka budget already hai ya nahi
      const all = await getBudgets();
      const existing = all.find((b) => b.year === year && b.month === month);

      if (existing) {
        await updateBudget(existing.id, amount);
      } else {
        await createBudget({ year, month, amount });
      }

      setEditing(false);
      setInput("");
      await loadStatus();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not save budget");
    }
  };

  if (!status) {
    return (
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 mb-6">
        <p className="text-slate-400 text-sm">Loading budget...</p>
      </div>
    );
  }

  const percentage = status.percentage_used || 0;
  const barWidth = Math.min(percentage, 100);   // 100% se zyada bar na phaile

  // Rang tay karo: 100%+ laal, 80%+ narangi, warna hara
  let barColor = "bg-green-500";
  let textColor = "text-green-700";

  if (status.is_over_budget) {
    barColor = "bg-red-500";
    textColor = "text-red-700";
  } else if (status.is_near_limit) {
    barColor = "bg-amber-500";
    textColor = "text-amber-700";
  }

  const monthName = new Date(year, month - 1).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-slate-800">
          Monthly Budget — {monthName}
        </h2>

        {!editing && (
          <button
            onClick={() => {
              setEditing(true);
              setInput(status.budget_amount ? String(status.budget_amount) : "");
            }}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {status.budget_amount ? "Change" : "Set Budget"}
          </button>
        )}
      </div>

      {editing && (
        <div className="mb-4">
          {error && (
            <p className="text-red-600 text-sm mb-2">{error}</p>
          )}
          <div className="flex gap-2">
            <input
              type="number"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Budget amount"
              className="flex-1 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
            >
              Save
            </button>
            <button
              onClick={() => { setEditing(false); setError(""); }}
              className="text-slate-600 hover:bg-slate-100 px-3 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {status.budget_amount ? (
        <>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-600">
              {formatCurrency(status.spent)} of {formatCurrency(status.budget_amount)}
            </span>
            <span className={`font-semibold ${textColor}`}>
              {percentage.toFixed(1)}%
            </span>
          </div>

          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full ${barColor} transition-all duration-500`}
              style={{ width: `${barWidth}%` }}
            />
          </div>

          <div className="mt-3 text-sm">
            {status.is_over_budget ? (
              <p className="text-red-700 font-medium">
                Over budget by {formatCurrency(Math.abs(status.remaining))}
              </p>
            ) : status.is_near_limit ? (
              <p className="text-amber-700 font-medium">
                Only {formatCurrency(status.remaining)} left — approaching limit
              </p>
            ) : (
              <p className="text-slate-600">
                {formatCurrency(status.remaining)} remaining
              </p>
            )}
          </div>
        </>
      ) : (
        !editing && (
          <p className="text-slate-400 text-sm">
            No budget set for this month. {formatCurrency(status.spent)} spent so far.          </p>
        )
      )}
    </div>
  );
}

export default BudgetPanel;