import './TicketPanel.css';

const TicketPanel = ({ ticket, onRemove }) => {
  const total = ticket.reduce(
    (sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="ticket-panel">
      <h2>Venta actual</h2>
      <p className="ticket-client">Cliente: Público en general</p>

      {ticket.length === 0 ? (
        <p className="ticket-empty">Agrega productos para empezar la venta.</p>
      ) : (
        <ul className="ticket-list">
          {ticket.map((item) => (
            <li key={item.id} className="ticket-item">
              <span>{item.name} ×{item.qty}</span>
              <span>${item.price * item.qty}</span>
              <button
                type="button"
                className="ticket-remove"
                onClick={() => onRemove(item.id)}
                title="Quitar producto"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="ticket-subtotal">
        <span>Subtotal</span>
        <span>${total}</span>
      </div>
      <p className="ticket-note">IVA incluido</p>

      <div className="ticket-total-box">
        <span className="ticket-total-label">TOTAL</span>
        <span className="ticket-total-amount">${total.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default TicketPanel;