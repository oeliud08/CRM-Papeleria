import { useState } from "react";
import { products } from "../services/products";
import ProductGrid from "../components/sales/ProductGrid";
import TicketPanel from "../components/sales/TicketPanel";
import PaymentMethods from "../components/sales/PaymentMethods";
import ChangeCalculator from "../components/sales/ChangeCalculator";
import "./Ventas.css";

const Ventas = () => {
  const [ticket, setTicket] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Efectivo");
  const [received, setReceived] = useState("");

  const total = ticket.reduce((sum, item) => sum + item.price * item.qty, 0);

  const addToTicket = (product) => {
    const existing = ticket.find((item) => item.id === product.id);

    if (existing) {
      setTicket(
        ticket.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        ),
      );
    } else {
      setTicket([...ticket, { ...product, qty: 1 }]);
    }
  };

  const handleCobrar = () => {
    console.log("Cobrar", { ticket, paymentMethod, received });
  };

  const handleCancelar = () => {
    setTicket([]);
    setReceived("");
  };

  return (
    <div className="ventas-page">
      <div className="ventas-header">
        <h1>Ventas</h1>
        <p className="ventas-subtitle">Punto de venta — cobra rápido, sin errores</p>
      </div>

      <div className="ventas-content">
        <div className="ventas-grid">
          <ProductGrid products={products} onAddToCart={addToTicket} />
        </div>

        <div className="ventas-ticket">
          <TicketPanel ticket={ticket} />
          <PaymentMethods method={paymentMethod} onSelect={setPaymentMethod} />
          <ChangeCalculator
            total={total}
            received={received}
            onReceivedChange={setReceived}
          />
          <button
            className="cobrar-button"
            disabled={ticket.length === 0}
            onClick={handleCobrar}
          >
            Cobrar • ${total.toFixed(2)}
          </button>
          <button className="cancelar-button" onClick={handleCancelar}>
            Cancelar venta
          </button>
          <p className="ventas-note">El stock baja solo al cobrar.</p>
        </div>
      </div>
    </div>
  );
};

export default Ventas;
