const PaymentBreakdown = ({ data, total }) => {
  const maxAmount = Math.max(...data.map((d) => d.amount));

  return (
    <div className="payment-breakdown">
      <h3>Cómo pagan los clientes</h3>
      {data.map((item) => (
        <div key={item.method} className="bar-row">
          <span className="bar-label">{item.method}</span>
          <div className="bar-track">
            <div
              className={item.amount === maxAmount ? "bar-fill amber" : "bar-fill"}
              style={{ width: `${(item.amount / maxAmount) * 100}%` }}
            />
          </div>
          <span className="bar-value">
            {Math.round((item.amount / total) * 100)}% • ${item.amount.toLocaleString("es-MX")}
          </span>
        </div>
      ))}
    </div>
  );
};

export default PaymentBreakdown;
