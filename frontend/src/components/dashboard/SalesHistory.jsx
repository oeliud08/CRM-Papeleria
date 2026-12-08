import "./SalesHistory.css";
import { useState } from "react";
import SaleDetailModal from "./SaleDetailModal";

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
  const method = sale.payment_method;
  if (method === "fiado") return sale.fiado_cobrado ? "Cobrado" : "Fiado";
  if (method === "efectivo") return "Efectivo";
  if (method === "tarjeta") return "Tarjeta";
  if (method === "transferencia") return "Transferencia";
  return method || "—";
};


const methodPillClass = (sale) => {
  if (sale.payment_method === "fiado") {
    return sale.fiado_cobrado ? "method-pill cobrado" : "method-pill fiado";
  }
  return "method-pill";
};

const SalesHistory = ({ sales }) => {
    const [selectedSale, setSelectedSale] = useState(null);
  return (
    <div className="sales-history-card">
      <h2>Registro de ventas</h2>
      <p className="sales-history-subtitle">
        Historial completo, solo lectura. Las ventas no se editan.
      </p>

      {!sales || sales.length === 0 ? (
        <p>Aún no hay ventas registradas.</p>
      ) : (
        <table className="sales-history-table">
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Fecha y hora</th>
              <th>Vendedor</th>
              <th>Lo vendido</th>
              <th>Método de pago</th>
              <th>Total cobrado</th>
              <th>Recibido</th>
              <th>Cambio</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr
                key={sale.id}
                className="sale-row"
                onClick={() => setSelectedSale(sale)}
              >
                <td>#{sale.id}</td>
                <td>{formatFechaHora(sale.created_at)}</td>
                <td>{formatVendedor(sale.seller)}</td>
                <td>
                  {sale.items.map((item) => (
                    <div key={item.id}>
                      {item.quantity} × {item.product} — {money(item.price)}
                    </div>
                  ))}
                </td>
                <td>
                  <span className={methodPillClass(sale)}>
                    {formatMetodo(sale)}
                  </span>
                </td>
                <td>{money(sale.total)}</td>
                <td>{money(sale.received)}</td>
                <td>{money(sale.change)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {selectedSale && (
        <SaleDetailModal
          sale={selectedSale}
          onClose={() => setSelectedSale(null)}
        />
      )}
    </div>
  );
};

export default SalesHistory;
