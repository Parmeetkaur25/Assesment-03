import { useContext, useState } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { ExpenseProvider } from "./context/Expense";
import Dashboard from "./components/Dashboard";

const AppContent = () => {
  const [username, setUsername] = useState("");
  const { isAuthenticated, login } = useContext(AuthContext);

  const handleLogin = () => {
    const name = username.trim();
    if (name) {
      login(name);
      setUsername("");
    }
  };

  return (
    <div className="App" style={{
      padding: "10px",
      textAlign: "center",
      fontStyle: "italic",
      marginTop: "200px",
      border: "1px solid #d2cbcbff",
      borderRadius: "8px",
      maxWidth: "50%",
      marginLeft: "auto",
      marginRight: "auto",
      marginBottom: "200px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"

    }}>
      {!isAuthenticated ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center", margin: "20px 10px" }}>
          <h1>Please log in to access the dashboard</h1>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{
                border: "2px solid #175475ff",
                borderRadius: "4px",
                padding: "8px",
                fontSize: "16px",
                width: "200px"
              }}
            />
            <button onClick={handleLogin} style={{
              border: "2px solid",
              borderRadius: "7px",
              padding: "8px",
              fontSize: "16px",
              backgroundColor: "#0a0e59ff",
              color: "#ffffffff"
            }}>Log In</button>
          </div>
        </div>
      ) : (
        <Dashboard />
      )}
    </div>
  );
};

export default function AppMain() {
  return (
    <AuthProvider>
      <ExpenseProvider>
        <AppContent />
      </ExpenseProvider>
    </AuthProvider>
  );
}
