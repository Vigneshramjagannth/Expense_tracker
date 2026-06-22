import { useState } from "react";
import "./ExpenseForm.css";
import api from "../services/api";
function ExpenseForm() {
  const [expenseName, setExpenseName] = useState("");
  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    api.post("/expenses", {
      Expense_name: expenseName,
      amount,
      Purpose: purpose,
    })
    .then((response) => {
      console.log("Expense added:", response.data);
    })
    .catch((error) => {
      console.error("Error adding expense:", error);
    });

    setExpenseName("");
    setAmount("");
    setPurpose("");
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Expense Name"
        value={expenseName}
        onChange={(e) => setExpenseName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        type="text"
        placeholder="Purpose"
        value={purpose}
        onChange={(e) => setPurpose(e.target.value)}
      />

      <button type="submit">
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;