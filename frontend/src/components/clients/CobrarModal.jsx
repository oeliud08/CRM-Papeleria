import { useState } from "react";
import { cobrarFiado } from "../../services/api";
import "../sales/FiadoModal.css";

const money = (n) => `$${Number(n).toLocaleString("es-MX")}`;

const CobrarModal = ({ customer, onClose, onPaid }) => {
  const [amount, setAmount] = useState(String(customer.fiado || 0));
  const [paymentMethod, setPaymentMethod] = useState("efectivo");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleConfirm = async () => {
    setError("");
    setSaving(true);
    try {
      const updated = await cobrarFiado(customer.id, {
        amount: Number(amount),
        payment_method: paymentMethod,
      });
      onPaid(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fiado-modal-overlay">
      <div className="fiado-modal-card">
        <h2>Cobrar fiado</h2>
        <p>Cliente: <strong>{customer.name}</strong></p>
        <p>Debe: <strong>{money(customer.fiado)}</strong></p>

        <label className="fiado-modal-label">Cantidad a cobrar</label>
        <input
          className="fiado-modal-input"
          type="number"
          min="0"
          step="0.01"
          max={customer.fiado}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label className="fiado-modal-label">Método de pago</label>
        <select
          className="fiado-modal-input"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="efectivo">Efectivo</option>
          <option value="tarjeta">Tarjeta</option>
          <option value="transferencia">Transferencia</option>
        </select>

        {error && <p className="login-error">{error}</p>}

        <button className="fiado-confirm-button" onClick={handleConfirm} disabled={saving}>
          {saving ? "Cobrando..." : `Cobrar ${money(Number(amount) || 0)}`}
        </button>
        <button className="fiado-cancel-button" type="button" onClick={onClose}>
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default CobrarModal;