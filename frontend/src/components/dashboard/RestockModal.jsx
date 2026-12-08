import { useState } from "react";
import { restockProduct } from "../../services/api";
import "./RestockModal.css";

const RestockModal = ({ product, onClose, onRestocked }) => {
  const [quantity, setQuantity] = useState(10);
  const [error, setError] = useState("");

  const handleConfirm = async () => {
    const qty = parseInt(quantity, 10);
    if (!qty || qty <= 0) {
      setError("La cantidad debe ser mayor a 0");
      return;
    }
    try {
      const updated = await restockProduct(product.id, qty);
      onRestocked(updated);
      onClose();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="restock-modal" onClick={(e) => e.stopPropagation()}>
        <h3>Reponer stock</h3>
        <p>
          <strong>{product.name}</strong> — stock actual: {product.stock}
        </p>
        <label>Cantidad a reponer</label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        {error && <p className="modal-error">{error}</p>}
        <div className="modal-actions">
          <button className="modal-cancel" onClick={onClose}>
            Cancelar
          </button>
          <button className="modal-confirm" onClick={handleConfirm}>
            Reponer
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestockModal;