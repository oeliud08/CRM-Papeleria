import './TicketPanel.css';

const TicketPanel = ({ ticket, onRemove }) => {
  const total = ticket.reduce(
    (sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="ticket-panel">
      <h2>Ticket</h2>

      {ticket.length === 0 ? (
        <p className="ticket-empty">Agrega productos para empezar la venta.</p>
      ) : (
        <ul className="ticket-list">
          {ticket.map((item) => (
            <li key={item.id} className="ticket-item">
              <span>{item.name}</span>
              <span>x{item.qty}</span>
              <span>${item.price * item.qty}</span>
              <button
                className="ticket-remove"
                onClick={() => onRemove(item.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="ticket-total">
        <span>Total</span>
        <span>${total}</span>
      </div>
    </div>
  );
};

export default TicketPanel;
