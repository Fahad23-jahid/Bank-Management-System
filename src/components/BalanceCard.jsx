import formatCurrency from "../utils/formatCurrency";

function BalanceCard({ title, amount }) {
  return (
    <div className="summary-card">
      <p>{title}</p>
      <strong>{formatCurrency(amount)}</strong>
    </div>
  );
}
export default BalanceCard;
