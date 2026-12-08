import { useState, useEffect } from "react";
import { getCustomers, createCustomer } from "../../services/api";
import "./FiadoModal.css";

const money = (n) => `$${Number(n).toLocaleString("es-MX")}`;

const FiadoModal = ({ total, onClose, onConfirm }) => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState("");
  const [mode, setMode] = useState("select");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getCustomers()
      .then(setCustomers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectConfirm = () => {
    if (!selectedId) {
      setError("Elige un cliente para fiar.");
      return;
    }
    onConfirm(Number(selectedId));
  };

  const handleCreateConfirm = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const created = await createCustomer({ name: name.trim(), phone: phone.trim() });
      onConfirm(created.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fiado-modal-overlay">
      <div className="fiado-modal-card">
        <h2>Fiar venta</h2>
        <p>Total a fiar: <strong>{money(total)}</strong></p>
        <p>El cliente queda debiendo este monto. No se cobra nada ahora.</p>

        <div className="fiado-modal-tabs">
          <button
            type="button"
            className={mode === "select" ? "fiado-modal-tab activo" : "fiado-modal-tab"}
            onClick={() => setMode("select")}
          >
            Elegir cliente
          </button>
          <button
            type="button"
            className={mode === "create" ? "fiado-modal-tab activo" : "fiado-modal-tab"}
            onClick={() => setMode("create")}
          >
            Crear cliente
          </button>
        </div>

        {loading ? (
          <p>Cargando clientes...</p>
        ) : mode === "select" ? (
          <>
            <label className="fiado-modal-label">Cliente</label>
            <select
              className="fiado-modal-input"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
            >
              <option value="">— Elige un cliente —</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — fiado {money(c.fiado || 0)}
                </option>
              ))}
            </select>
            <button className="fiado-confirm-button" onClick={handleSelectConfirm}>
              Fiar por {money(total)}
            </button>
          </>
        ) : (
          <form onSubmit={handleCreateConfirm}>
            <label className="fiado-modal-label">Nombre del cliente</label>
            <input
              className="fiado-modal-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nombre del cliente"
              required
            />
            <label className="fiado-modal-label">Teléfono (opcional)</label>
            <input
              className="fiado-modal-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Teléfono"
            />
            <button className="fiado-confirm-button" type="submit" disabled={saving}>
              {saving ? "Guardando..." : `Crear y fiar por ${money(total)}`}
            </button>
          </form>
        )}

        {error && <p className="login-error">{error}</p>}

        <button className="fiado-cancel-button" type="button" onClick={onClose}>
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default FiadoModal;