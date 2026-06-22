import "./Home.css";

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <h1>Track Every Expense Smartly</h1>

        <p>
          Manage your expenses, analyze spending,
          and save money efficiently.
        </p>

        <button>Get Started</button>
      </section>

      <section className="features">

        <div className="feature">
          <h2>📊 Analytics</h2>
          <p>Visual reports and insights.</p>
        </div>

        <div className="feature">
          <h2>💸 Tracking</h2>
          <p>Track every expense.</p>
        </div>

        <div className="feature">
          <h2>📈 Reports</h2>
          <p>Monthly summaries.</p>
        </div>

      </section>

    </div>
  );
}

export default Home;