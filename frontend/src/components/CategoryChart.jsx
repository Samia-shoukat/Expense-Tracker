import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { formatCurrency, CATEGORY_COLORS } from "../utils/format";

function CategoryChart({ expenses }) {
  // Har category ka total nikalte hain
  const totals = {};
  expenses.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });

  // Recharts ko array chahiye, object nahi
  const data = Object.entries(totals).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">
        Spending by Category
      </h2>

      {data.length === 0 ? (
        <div className="h-64 flex items-center justify-center">
          <p className="text-slate-400 text-sm">No data to display</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              innerRadius={50}
              paddingAngle={2}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_COLORS[entry.name] || "#64748b"}
                />
              ))}
            </Pie>

            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default CategoryChart;