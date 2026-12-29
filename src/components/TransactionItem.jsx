import formatCurrency from "../utils/formatCurrency";

function TransactionItem({ transaction = {} }) {
  const isWithdrawal = transaction.type === "Withdraw";

  return (
    <div className="transaction-row">
      <div className="transaction-details">
        <span
          className={`transaction-mark${isWithdrawal ? " withdrawal" : ""}`}
          aria-hidden="true"
        >
          {isWithdrawal ? "↗" : "＋"}
        </span>
        <div>
          <div className="transaction-name">{transaction.type || "Transaction"}</div>
          <div className="transaction-date">{transaction.date || "Date unavailable"}</div>
        </div>
      </div>
      <span className={`transaction-amount${isWithdrawal ? " withdrawal" : ""}`}>
        {isWithdrawal ? "−" : "+"}{formatCurrency(transaction.amount)}
      </span>
    </div>
  );
}
export default TransactionItem;
