import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { ExpenseContext } from "../context/Expense";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const { expenses = [], removeExpense, addExpense } = useContext(ExpenseContext);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const total = expenses.reduce((sum, e) => {
    const amt = Number(e.amount) || 0;
    return sum + amt;
  }, 0);

  return (
    <div style={{ padding: 20 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ textAlign: "center", justifyContent: "center", display: "flex", }}>Welcome, {user?.username ?? "User"}!</h2>
        <button style={{
              border: "2px solid ",
              borderRadius: "7px",
              padding: "8px",
              fontSize: "16px",
              backgroundColor: "#11284e23"
            }} onClick={logout}>Log out</button>
      </header>

      <section style={{ marginTop: 20 }}>
        <h3>Total Balance</h3>
        <div style={{ fontSize: 24, fontWeight: 600 }}>₹{total.toFixed(2)}</div>
      </section>

      <section style={{ marginTop: 24 }}>
        <h4>Add Expense</h4>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!title || !amount) return;
            addExpense({ title, amount: Number(amount), category });
            setTitle("");
            setAmount("");
            setCategory("");
          }}
          style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12, flexWrap: "wrap" }}
        >
          <input style={{
                border: "2px solid #e0e0e0ff",
                borderRadius: "4px",
                padding: "8px",
                fontSize: "16px",
                width: "200px",
                color: "#b34b4bff"
              }}
               placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input style={{
                border: "2px solid #ddd8d8ff",
                borderRadius: "4px",
                padding: "8px",
                fontSize: "16px",
                width: "200px"
              }} placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <input style={{
                border: "2px solid #e7e1e1ff",
                borderRadius: "4px",
                padding: "8px",
                fontSize: "16px",
                width: "200px"
              }} placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
          <button 
          style={{
              border: "2px solid ",
              borderRadius: "7px",
              padding: "8px",
              fontSize: "16px",
              backgroundColor: "#0f2248ff",
              display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                color: "#ffffffff"
            }}
             type="submit">Add</button>
        </form>
        <h3>Expenses</h3>
        {expenses.length === 0 ? (
          <p>No expenses yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {expenses.map((exp) => (
              <li key={exp.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #eee" }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{exp.title || "Untitled"}</div>
                  <div style={{ fontSize: 12, color: "#666" }}>{exp.category || "Uncategorized"}</div>
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ fontWeight: 700 }}>₹{(Number(exp.amount) || 0).toFixed(2)}</div>
                  <button onClick={() => removeExpense(exp.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
