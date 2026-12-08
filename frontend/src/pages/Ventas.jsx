import { useState, useEffect } from "react";
import { getProducts, createSale } from "../services/api";
import ProductGrid from "../components/sales/ProductGrid";
import TicketPanel from "../components/sales/TicketPanel";
import PaymentMethods from "../components/sales/PaymentMethods";
import ChangeCalculator from "../components/sales/ChangeCalculator";
import "./Ventas.css";
import FiadoModal from "../components/sales/FiadoModal";

const Ventas = ({ user }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ticket, setTicket] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Efectivo");
  const [received, setReceived] = useState("");
  const [sending, setSending] = useState(false);
  const [showFiado, setShowFiado] = useState(false);

  const total = ticket.reduce((sum, item) => sum + item.price * item.qty, 0);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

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

  const removeFromTicket = (productId) => {
    setTicket(ticket.filter((item) => item.id !== productId));
  };

  const handleCobrar = async () => {
    setError("");
    setSending(true);
    try {
      const items = ticket.map((item) => ({
        product_id: item.id,
        quantity: item.qty,
      }));
      await createSale({
        items,
        payment_method: paymentMethod.toLowerCase(),
        received: Number(received) || 0,
        seller: user?.username,
      });
      setTicket([]);
      setReceived("");
      await loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const handleFiar = async (customerId) => {
    setError("");
    setSending(true);
    try {
      const items = ticket.map((item) => ({
        product_id: item.id,
        quantity: item.qty,
      }));
      await createSale({
        items,
        payment_method: "fiado",
        received: 0,
        customer_id: customerId,
        seller: user?.username,
      });
      setTicket([]);
      setReceived("");
      setShowFiado(false);
      await loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const handleCancelar = () => {
    setTicket([]);
    setReceived("");
  };

  return (
    <div className="ventas-page">
      <div className="ventas-header">
        <h1>Ventas</h1>
        <p className="ventas-subtitle">
          Punto de venta — cobra rápido, sin errores
        </p>
      </div>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <div className="ventas-content">
          <div className="ventas-grid">
            <ProductGrid products={products} onAddToCart={addToTicket} />
          </div>

          <div className="ventas-ticket">
            <TicketPanel ticket={ticket} onRemove={removeFromTicket} />
            <PaymentMethods
              method={paymentMethod}
              onSelect={setPaymentMethod}
            />
            <ChangeCalculator
              total={total}
              received={received}
              onReceivedChange={setReceived}
            />
            <button
              className="cobrar-button"
              disabled={ticket.length === 0 || sending}
              onClick={handleCobrar}
            >
              {sending ? "Cobrando..." : `Cobrar • $${total.toFixed(2)}`}
            </button>
            <button
              className="fiar-button"
              disabled={ticket.length === 0 || sending}
              onClick={() => setShowFiado(true)}
            >
              Fiar • ${total.toFixed(2)}
            </button>
            <button className="cancelar-button" onClick={handleCancelar}>
              Cancelar venta
            </button>
            <p className="ventas-note">El stock baja solo al cobrar.</p>
          </div>
          {showFiado && (
            <FiadoModal
              total={total}
              onClose={() => setShowFiado(false)}
              onConfirm={handleFiar}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Ventas;
