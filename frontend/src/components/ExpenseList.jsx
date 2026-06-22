import "./ExpenseList.css";

function ExpenseList() {
  const expenses = [
    {
      id: 1,
      Expense_name: "Paper Bill",
      amount: 250,
      Purpose: "General",
    },
    {
      id: 2,
      Expense_name: "Internet",
      amount: 999,
      Purpose: "Monthly Bill",
    },
  ];

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <div className="expense-card" key={expense.id}>
          <h3>{expense.Expense_name}</h3>

          <p>₹ {expense.amount}</p>

          <span>{expense.Purpose}</span>

          <div className="btn-group">
            <button>Edit</button>
            <button>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;