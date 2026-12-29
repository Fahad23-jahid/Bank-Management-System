import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Transactions from "./pages/Transactions";
import "./App.css";

function App() {
  const [balance, setBalance] = useState(() => {
    const saved = localStorage.getItem("balance");
    return saved !== null ? Number(saved) : 5000;
  });
  const [totalDeposit, setTotalDeposit] = useState(() => {
    return Number(localStorage.getItem("totalDeposit")) || 0;
  });
  const [totalWithdraw, setTotalWithdraw] = useState(() => {
    return Number(localStorage.getItem("totalWithdraw")) || 0;
  });
  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });

  useEffect(() => {
    localStorage.setItem("balance", balance);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    localStorage.setItem("totalDeposit", totalDeposit);
    localStorage.setItem("totalWithdraw", totalWithdraw);
  }, [balance, transactions, totalDeposit, totalWithdraw]);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="workspace">
        <header className="topbar">
          <p className="breadcrumb">Personal banking <span>/</span> Accounts</p>
          <div className="profile">
            <span className="profile-avatar" aria-hidden="true">F</span>
            <span className="profile-name">Fahad</span>
          </div>
        </header>
        <div className="page-content">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  balance={balance}
                  totalDeposit={totalDeposit}
                  totalWithdraw={totalWithdraw}
                  transactions={transactions}
                />
              }
            />
            <Route
              path="/deposit"
              element={
                <Deposit
                  balance={balance}
                  setBalance={setBalance}
                  totalDeposit={totalDeposit}
                  setTotalDeposit={setTotalDeposit}
                  transactions={transactions}
                  setTransactions={setTransactions}
                />
              }
            />
            <Route
              path="/withdraw"
              element={
                <Withdraw
                  balance={balance}
                  setBalance={setBalance}
                  totalWithdraw={totalWithdraw}
                  setTotalWithdraw={setTotalWithdraw}
                  transactions={transactions}
                  setTransactions={setTransactions}
                />
              }
            />
            <Route
              path="/transactions"
              element={<Transactions transactions={transactions} />}
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}
export default App;
