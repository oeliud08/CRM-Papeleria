import './Payment.css';

const PaymentMethods = ({ methods, onSelect }) => {
  const method = ["Efectivo", "Tarjeta", "Transferencia"];

  return (
    <div className="payment-methods">
      <h3>Método de pago</h3>
      <div className="payment-buttons">
        {method.map((m) => (
          <button
            key={m}
            className={
              method === m ? "payment-button activo" : "payment-button"
            }
            onClick={() => onSelect(m)}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethods;
