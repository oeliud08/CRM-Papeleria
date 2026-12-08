import { useState, useEffect } from "react";
import { getCustomerSales } from "../../services/api";
import "./ClientDetailModal.css";

const money = (n) => `$${Number(n).toLocaleString("es-MX")}`;

const formatFechaHora = (iso) => {
  return new Date(iso).toLocaleString("es-MX", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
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

const ClientDetailModal = ({ customer, onClose }) => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomerSales(customer.id)
      .then(setSales)
      .catch(() => setSales([]))
      .finally(() => setLoading(false));
  }, [customer.id]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="client-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="client-detail-header">
          <h2>{customer.name}</h2>
          <button className="client-detail-close" onClick={onClose}>
            ×
          </button>
        </div>
        <p className="client-detail-line">
          Teléfono: <strong>{customer.phone || "—"}</strong>
        </p>
        <p className="client-detail-line">
          Fiado por cobrar: <strong>{money(customer.fiado || 0)}</strong>
        </p>
        <p className="client-detail-line">
          Total comprado: <strong>{money(customer.total || 0)}</strong>
        </p>
        <p className="client-detail-line">
          Última compra: <strong>{customer.lastPurchase}</strong>
        </p>
        <h3>Historial de compras</h3>
        {loading ? (
          <p>Cargando...</p>
        ) : sales.length === 0 ? (
          <p>Sin compras registradas.</p>
        ) : (
          <div className="client-detail-history">
            {sales.map((sale) => (
              <div key={sale.id} className="client-detail-sale">
                <div className="client-detail-sale-top">
                  <span>
                    Ticket #{sale.id} • {formatFechaHora(sale.created_at)}
                  </span>
                  <strong>{money(sale.total)}</strong>
                </div>
                <div className="client-detail-sale-items">
                  {sale.items.map((item) => (
                    <div key={item.id}>
                      {item.quantity} × {item.product} — {money(item.price)}
                    </div>
                  ))}
                </div>
                <span className="client-detail-metodo">{formatMetodo(sale)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDetailModal;