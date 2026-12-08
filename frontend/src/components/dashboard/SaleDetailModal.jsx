import "./SaleDetailModal.css";

const money = (n) => `$${Number(n).toLocaleString("es-MX")}`;

const formatFechaHora = (iso) => {
  return new Date(iso).toLocaleString("es-MX", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
};

const formatVendedor = (seller) => {
  if (!seller) return "—";
  if (seller.startsWith("empleado_")) return "Empleado";
  return seller;
};

const formatMetodo = (sale) => {
  if (sale.payment_method === "fiado") {
    return sale.fiado_cobrado ? "Cobrado" : "Fiado";
  }
  if (sale.payment_method === "efectivo") return "Efectivo";
  if (sale.payment_method === "tarjeta") return "Tarjeta";
  if (sale.payment_method === "transferencia") return "Transferencia";
  return sale.payment_method || "—";
};

const methodPillClass = (sale) => {
  if (sale.payment_method === "fiado") {
    return sale.fiado_cobrado ? "method-pill cobrado" : "method-pill fiado";
  }
  return "method-pill";
};

const SaleDetailModal = ({ sale, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="sale-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sale-detail-header">
          <h2>Ticket #{sale.id}</h2>
          <button className="sale-detail-close" onClick={onClose}>
            ×
          </button>
        </div>
        <p className="sale-detail-line">{formatFechaHora(sale.created_at)}</p>
        <p className="sale-detail-line">
          Vendedor: <strong>{formatVendedor(sale.seller)}</strong>
        </p>
        <p className="sale-detail-line">
          Método: <span className={methodPillClass(sale)}>{formatMetodo(sale)}</span>
        </p>
        <div className="sale-detail-items">
          {sale.items.map((item) => (
            <div key={item.id} className="sale-detail-item">
              <span>
                {item.quantity} × {item.product}
              </span>
              <span>{money(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="sale-detail-totals">
          <div className="sale-detail-total">
            <span>Total cobrado</span>
            <strong>{money(sale.total)}</strong>
          </div>
          <div className="sale-detail-total">
            <span>Recibido</span>
            <strong>{money(sale.received)}</strong>
          </div>
          <div className="sale-detail-total">
            <span>Cambio</span>
            <strong>{money(sale.change)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SaleDetailModal;