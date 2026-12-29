import BalanceCard from "../components/BalanceCard";
import TransactionItem from "../components/TransactionItem";
import { Link } from "react-router-dom";
import formatCurrency from "../utils/formatCurrency";

function Dashboard({ balance, totalDeposit, totalWithdraw, transactions = [] }) {
  const recentTransactions = [...transactions].reverse().slice(0, 4);

  return (
    <>
      <section className="page-heading welcome-copy">
        <p className="eyebrow">Your finances, at a glance</p>
        <h1>Good to see you, Fahad.</h1>
        <p>Here’s what’s happening with your account.</p>
      </section>

      <div className="dashboard-layout">
        <section className="balance-panel" aria-label="Account balance">
          <p className="balance-label">Available balance</p>
          <p className="balance-amount">{formatCurrency(balance)}</p>
          <div className="account-meta">
            <span>Everyday account<strong>•••• 6789</strong></span>
            <span>Account holder<strong>Fahad</strong></span>
          </div>
        </section>

        <section className="quick-panel">
          <h2 className="panel-title">Make a move</h2>
          <p className="panel-subtitle">Manage your account in a couple of clicks.</p>
          <div className="quick-links">
            <Link className="quick-link" to="/deposit">
              <span>Add money</span><span aria-hidden="true">↗</span>
            </Link>
            <Link className="quick-link" to="/withdraw">
              <span>Withdraw money</span><span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </div>

      <section className="summary-grid" aria-label="Account totals">
        <BalanceCard title="Total deposited" amount={totalDeposit} />
        <BalanceCard title="Total withdrawn" amount={totalWithdraw} />
      </section>

      <section className="activity-panel">
        <div className="section-heading">
          <h2 className="panel-title">Recent activity</h2>
          <Link className="text-link" to="/transactions">View all</Link>
        </div>
        {recentTransactions.length > 0 ? (
          <div className="transaction-list">
            {recentTransactions.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        ) : (
          <p className="empty-inline">Your recent deposits and withdrawals will appear here.</p>
        )}
      </section>
    </>
  );
}
export default Dashboard;
