import { formatCurrency } from "../utils/format";

function SummaryCards({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const count = expenses.length;

  const byCategory = {};
  expenses.forEach((e) => {
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
  });

  const topCategory =
    Object.keys(byCategory).length > 0
      ? Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]
      : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-xl p-5 shadow-sm">
        <p className="text-blue-100 text-sm font-medium">Total Expense</p>
        <p className="text-3xl font-bold mt-1">{formatCurrency(total)}</p>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <p className="text-slate-500 text-sm font-medium">Entries</p>
        <p className="text-3xl font-bold text-slate-800 mt-1">{count}</p>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <p className="text-slate-500 text-sm font-medium">Top Category</p>
        {topCategory ? (
          <>
            <p className="text-2xl font-bold text-slate-800 mt-1">
              {topCategory[0]}
            </p>
            <p className="text-sm text-slate-500">
              {formatCurrency(topCategory[1])}
            </p>
          </>
        ) : (
          <p className="text-2xl font-bold text-slate-400 mt-1">—</p>
        )}
      </div>

    </div>
  );
}

export default SummaryCards;