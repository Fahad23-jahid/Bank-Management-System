import { useState, useRef } from "react";
import formatCurrency from "../utils/formatCurrency";

function Withdraw({
  balance,
  setBalance,
  totalWithdraw,
  setTotalWithdraw,
  transactions,
  setTransactions,
}) {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [hasError, setHasError] = useState(false);
  const inputRef = useRef(null);
  function handleWithdraw(e) {
    e.preventDefault();

    const money = Number(amount);
    if (amount === "" || money <= 0 || !Number.isFinite(money)) {
      setMessage("Please enter a valid amount");
      setHasError(true);
      return;
    }
    if (money > balance) {
      setMessage("Insufficient Balance!");
      setHasError(true);
      return;
    }
    setBalance(balance - money);
    setTotalWithdraw(totalWithdraw + money);
    const newTransaction = {
      id: Date.now(),
      type: "Withdraw",
      amount: money,
      date: new Date().toLocaleString(),
    };
    setTransactions([...transactions, newTransaction]);
    setMessage("Money withdrawn successfully!");
    setHasError(false);
    setAmount("");
    inputRef.current?.focus();
  }
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">Move money</p>
        <h1>Withdraw</h1>
        <p>Take money out of your everyday account.</p>
      </section>
      <div className="form-layout">
        <section className="form-panel">
          <h2>Withdrawal details</h2>
          <p>Enter an amount up to your available balance.</p>
          <form onSubmit={handleWithdraw}>
            <label className="amount-label" htmlFor="withdraw-amount">Amount</label>
            <div className="amount-input-wrap">
              <span className="currency-symbol" aria-hidden="true">$</span>
              <input
                ref={inputRef}
                id="withdraw-amount"
                className="amount-input"
                type="number"
                min="0.01"
                step="0.01"
                max={balance}
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                aria-describedby="withdraw-message"
              />
            </div>
            <button className="primary-button" type="submit">Confirm withdrawal</button>
          </form>
          <p
            id="withdraw-message"
            className={`form-message${hasError ? " error" : ""}`}
            role="status"
          >
            {message}
          </p>
        </section>
        <aside className="balance-note">
          <p className="eyebrow">Available balance</p>
          <strong>{formatCurrency(balance)}</strong>
          <p>You can withdraw any amount up to your current balance.</p>
        </aside>
      </div>
    </>
  );
}
export default Withdraw;
