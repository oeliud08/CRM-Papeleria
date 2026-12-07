import { useState } from "react";
import { setFondo, hacerCorte } from "../../services/api";
import "./CajaModal.css";

const money = (n) => `$${Number(n).toLocaleString("es-MX")}`;

const CajaModal = ({ caja, onClose, onUpdated }) => {
  const [fondo, setFondoValue] = useState(String(caja.fondo_inicial || 0));
  const [contado, setContado] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const guardarFondo = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await setFondo(Number(fondo));
      onUpdated(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const cortar = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await hacerCorte(Number(contado));
      onUpdated(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="account-modal-overlay">
      <div className="account-modal-card">
        <h2>Dinero en caja</h2>
        <p>Fondo inicial: <strong>{money(caja.fondo_inicial)}</strong></p>
        <p>Ventas en efectivo hoy: <strong>{money(caja.ventas_efectivo)}</strong></p>
        <p>Ventas con tarjeta hoy: <strong>{money(caja.ventas_tarjeta)}</strong></p>
        <p>Ventas por transferencia hoy: <strong>{money(caja.ventas_transferencia)}</strong></p>
        <p>Esperado en caja: <strong>{money(caja.esperado)}</strong></p>
        {caja.cerrado && (
          <>
            <p>Contado: <strong>{money(caja.contado)}</strong></p>
            <p>Diferencia: <strong>{money(caja.diferencia)}</strong></p>
            <p>La caja de hoy ya está cerrada.</p>
          </>
        )}

        {!caja.cerrado && (
          <>
            <label className="account-modal-label">Fondo inicial del día</label>
            <input
              className="account-modal-input"
              type="number"
              min="0"
              step="0.01"
              value={fondo}
              onChange={(e) => setFondoValue(e.target.value)}
            />
            <button className="login-button" onClick={guardarFondo} disabled={loading}>
              Guardar fondo
            </button>

            <label className="account-modal-label">Dinero contado en físico</label>
            <input
              className="account-modal-input"
              type="number"
              min="0"
              step="0.01"
              value={contado}
              onChange={(e) => setContado(e.target.value)}
              placeholder="0.00"
            />
            <button className="login-button" onClick={cortar} disabled={loading || contado === ""}>
              Hacer corte de caja
            </button>
          </>
        )}

        {error && <p className="login-error">{error}</p>}

        <button className="account-modal-tab" type="button" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default CajaModal;