import ExpenseForm from "../components/ExpenseForm";
import "./AddExpense.css";

function AddExpense() {
  return (
    <div className="add-expense">

      <h1>Add New Expense</h1>

      <ExpenseForm />

    </div>
  );
}

export default AddExpense;