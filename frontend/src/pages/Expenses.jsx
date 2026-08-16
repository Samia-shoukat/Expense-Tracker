import FilterBar from "../components/FilterBar";
import ExpenseTable from "../components/ExpenseTable";

function Expenses({ expenses, onApplyFilters, onDelete, onEdit }) {
  return (
    <>
      <FilterBar onApply={onApplyFilters} />
      <ExpenseTable
        expenses={expenses}
        onDelete={onDelete}
        onEdit={onEdit}
      />
    </>
  );
}

export default Expenses;