import { useState, useRef } from "react";
import formatCurrency from "../utils/formatCurrency";

function Deposit({
  balance,
  setBalance,
  totalDeposit,
  setTotalDeposit,
  transactions,
  setTransactions,
}) {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [hasError, setHasError] = useState(false);
  const inputRef = useRef(null);
  function handleDeposit(e) {
    e.preventDefault();
    const money = Number(amount);
    if (amount === "" || money <= 0 || !Number.isFinite(money)) {
      setMessage("Please enter a valid amount");
      setHasError(true);
      return;
    }
    setBalance(balance + money);
    setTotalDeposit(totalDeposit + money);
    const newTransaction = {
      id: Date.now(),
      type: "Deposit",
      amount: money,
      date: new Date().toLocaleString(),
    };
    setTransactions([...transactions, newTransaction]);
    setMessage("Money deposited successfully!");
    setHasError(false);
    setAmount("");
    inputRef.current?.focus();
  }
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">Move money</p>
        <h1>Add money</h1>
        <p>Record a deposit to your everyday account.</p>
      </section>
      <div className="form-layout">
        <section className="form-panel">
          <h2>Deposit details</h2>
          <p>Enter the amount you’d like to add to your account.</p>
          <form onSubmit={handleDeposit}>
            <label className="amount-label" htmlFor="deposit-amount">Amount</label>
            <div className="amount-input-wrap">
              <span className="currency-symbol" aria-hidden="true">$</span>
              <input
                ref={inputRef}
                id="deposit-amount"
                className="amount-input"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                aria-describedby="deposit-message"
              />
            </div>
            <button className="primary-button" type="submit">Confirm deposit</button>
          </form>
          <p
            id="deposit-message"
            className={`form-message${hasError ? " error" : ""}`}
            role="status"
          >
            {message}
          </p>
        </section>
        <aside className="balance-note">
          <p className="eyebrow">Current balance</p>
          <strong>{formatCurrency(balance)}</strong>
          <p>Your balance updates as soon as you confirm this deposit.</p>
        </aside>
      </div>
    </>
  );
}
export default Deposit;
