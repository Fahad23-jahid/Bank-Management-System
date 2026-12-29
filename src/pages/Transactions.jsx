import TransactionItem from "../components/TransactionItem";
function Transactions({ transactions = [] }) {
  const sortedTransactions = [...transactions].reverse();

  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">Your account</p>
        <h1>Activity</h1>
        <p>A record of deposits and withdrawals on this device.</p>
      </section>
      {sortedTransactions.length === 0 ? (
        <div className="empty-state">
          <strong>No activity just yet</strong>
          <p>Your deposits and withdrawals will show up here.</p>
        </div>
      ) : (
        <div className="history-panel">
          {sortedTransactions.map((transaction) => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
      )}
    </>
  );
}
export default Transactions;
