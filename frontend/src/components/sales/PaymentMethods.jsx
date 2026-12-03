import './Payment.css';

const PaymentMethods = ({ method, onSelect }) => {
  const options = ["Efectivo", "Tarjeta", "Transferencia"];

  return (
    <div className="payment-methods">
      <h3>Método de pago</h3>
      <div className="payment-buttons">
        {options.map((m) => (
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
