import { formatCurrency, formatDate, CATEGORY_COLORS } from "../utils/format";

function ExpenseTable({ expenses, onDelete, onEdit }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 text-center">
        <p className="text-slate-400">No expenses yet. Add one using the form above.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800">All Expenses</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-5 py-3 font-medium">Title</th>
              <th className="text-left px-5 py-3 font-medium">Category</th>
              <th className="text-left px-5 py-3 font-medium">Date</th>
              <th className="text-right px-5 py-3 font-medium">Amount</th>
              <th className="text-right px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {expenses.map((expense) => (
              <tr key={expense.id} className="hover:bg-slate-50 transition">
                <td className="px-5 py-3 font-medium text-slate-800">
                  {expense.title}
                </td>

                <td className="px-5 py-3">
                  <span
                    className="inline-block px-2.5 py-1 rounded-full text-xs font-medium text-white"
                    style={{
                      backgroundColor:
                        CATEGORY_COLORS[expense.category] || "#64748b",
                    }}
                  >
                    {expense.category}
                  </span>
                </td>

                <td className="px-5 py-3 text-slate-600">
                  {formatDate(expense.date)}
                </td>

                <td className="px-5 py-3 text-right font-semibold text-slate-800">
                  {formatCurrency(expense.amount)}
                </td>

                <td className="px-5 py-3 text-right">
                  <button
                    onClick={() => onEdit(expense)}
                    className="text-blue-600 hover:text-blue-800 font-medium mr-3"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(expense.id)}
                    className="text-red-600 hover:text-red-800 font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ExpenseTable;