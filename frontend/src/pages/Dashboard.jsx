import ExpenseList from "../components/ExpenseList";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <h1>Dashboard</h1>

      <div className="stats">

        <div className="stat-card">
          <h3>Total Expenses</h3>
          <h2>₹15,000</h2>
        </div>

        <div className="stat-card">
          <h3>Transactions</h3>
          <h2>48</h2>
        </div>

        <div className="stat-card">
          <h3>Categories</h3>
          <h2>6</h2>
        </div>

      </div>

      <ExpenseList />

    </div>
  );
}

export default Dashboard;