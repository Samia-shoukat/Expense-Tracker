import SummaryCards from "../components/SummaryCards";
import BudgetPanel from "../components/BudgetPanel";
import ExpenseForm from "../components/ExpenseForm";
import CategoryChart from "../components/CategoryChart";

function Dashboard({ expenses, onCreate, refreshKey }) {
  return (
    <>
      <SummaryCards expenses={expenses} />
      <BudgetPanel refreshKey={refreshKey} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpenseForm onSubmit={onCreate} />
        <CategoryChart expenses={expenses} />
      </div>
    </>
  );
}

export default Dashboard;