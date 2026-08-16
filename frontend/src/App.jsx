import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  getExpenses,
  createExpense,
  deleteExpense,
  updateExpense,
} from "./api/expenses";
import Navbar from "./components/Navbar";
import EditModal from "./components/EditModal";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editing, setEditing] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [filters, setFilters] = useState({});

  const loadExpenses = async (activeFilters = filters) => {
    const data = await getExpenses(activeFilters);
    setExpenses(data);
    setRefreshKey((k) => k + 1);
  };

  useEffect(() => {
    loadExpenses({}).catch(console.error);
  }, []);

  const handleApplyFilters = async (newFilters) => {
    setFilters(newFilters);
    await loadExpenses(newFilters);
  };

  const handleCreate = async (expense) => {
    await createExpense(expense);
    await loadExpenses();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    await deleteExpense(id);
    await loadExpenses();
  };

  const handleUpdate = async (id, expense) => {
    await updateExpense(id, expense);
    await loadExpenses();
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100">
        <Navbar />

        <div className="max-w-7xl mx-auto px-8 pb-8">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  expenses={expenses}
                  onCreate={handleCreate}
                  refreshKey={refreshKey}
                />
              }
            />
            <Route
              path="/expenses"
              element={
                <Expenses
                  expenses={expenses}
                  onApplyFilters={handleApplyFilters}
                  onDelete={handleDelete}
                  onEdit={setEditing}
                />
              }
            />
          </Routes>
        </div>

        <EditModal
          expense={editing}
          onSave={handleUpdate}
          onClose={() => setEditing(null)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;