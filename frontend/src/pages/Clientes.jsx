import { useState, useEffect } from "react";
import { getCustomers, createCustomer } from "../services/api";
import KpiCard from "../components/dashboard/KpiCard";
import ClientTable from "../components/clients/ClientTable";
import "./Clientes.css";
import CobrarModal from "../components/clients/CobrarModal";
import ClientDetailModal from "../components/clients/ClientDetailModal";

const money = (n) => `$${Number(n).toLocaleString("es-MX")}`;

const formatLastPurchase = (c) => {
  if (!c.last_purchase) return "Sin compras";
  const last = new Date(c.last_purchase + "T12:00:00");
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const diffDays = Math.round((today - last) / 86400000);
  const amount = money(c.last_total || 0);
  if (diffDays <= 0) return `Hoy, ${amount}`;
  if (diffDays === 1) return `Ayer, ${amount}`;
  return `Hace ${diffDays} días, ${amount}`;
};

const Clientes = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [cobrarCliente, setCobrarCliente] = useState(null);
  const [verCliente, setVerCliente] = useState(null);

  const loadCustomers = async () => {
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError("");
    setSaving(true);
    try {
      await createCustomer({ name: name.trim(), phone: phone.trim() });
      setName("");
      setPhone("");
      setShowForm(false);
      await loadCustomers();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="clientes-page">
        <p>Cargando...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="clientes-page">
        <p className="error-message">{error}</p>
      </div>
    );
  }

  const fiadoTotal = customers.reduce((s, c) => s + (c.fiado || 0), 0);
  const deudores = customers.filter((c) => (c.fiado || 0) > 0).length;
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const frecuentes = customers.filter((c) => {
    if (!c.last_purchase) return false;
    const last = new Date(c.last_purchase + "T12:00:00");
    const diffDays = Math.round((today - last) / 86400000);
    return diffDays >= 0 && diffDays <= 7;
  }).length;
  const top = customers.reduce((best, c) => {
    if (!best) return c;
    return (c.month_total || 0) > (best.month_total || 0) ? c : best;
  }, null);
  const topValido = top && (top.month_total || 0) > 0;

  const kpis = [
    {
      id: 1,
      label: "CLIENTES FRECUENTES",
      value: String(frecuentes),
      subtext: "Compran cada semana",
    },
    {
      id: 2,
      label: "FIADO POR COBRAR",
      value: money(fiadoTotal),
      subtext: `${deudores} clientes deben`,
      alert: fiadoTotal > 0,
    },
    {
      id: 3,
      label: "CLIENTE TOP DEL MES",
      value: topValido ? top.name : "—",
      subtext: topValido
        ? `${money(top.month_total)} en compras`
        : "Sin ventas este mes",
    },
  ];

  const tableClients = customers.map((c) => ({
    ...c,
    lastPurchase: formatLastPurchase(c),
  }));

  return (
    <div className="clientes-page">
      <div className="clientes-header">
        <div>
          <h1>Clientes</h1>
          <p>
            {customers.length} clientes registrados • Fiado total por cobrar:{" "}
            {money(fiadoTotal)}
          </p>
        </div>
        <button
          className="new-sale-button"
          onClick={() => setShowForm(!showForm)}
        >
          + Nuevo cliente
        </button>
      </div>

      {showForm && (
        <form className="client-form" onSubmit={handleCreate}>
          <input
            placeholder="Nombre del cliente"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            placeholder="Teléfono (opcional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button className="new-sale-button" type="submit" disabled={saving}>
            {saving ? "Guardando..." : "Guardar cliente"}
          </button>
          <button type="button" onClick={() => setShowForm(false)}>
            Cancelar
          </button>
          {formError && <p className="error-message">{formError}</p>}
        </form>
      )}

      <div className="kpi-row">
        {kpis.map((kpi) => (
          <KpiCard
            key={kpi.id}
            label={kpi.label}
            value={kpi.value}
            subtext={kpi.subtext}
            alert={kpi.alert}
          />
        ))}
      </div>
      <ClientTable
        clients={tableClients}
        onCollect={(c) => setCobrarCliente(c)}
        onView={(c) => setVerCliente(c)}
      />
      {cobrarCliente && (
        <CobrarModal
          customer={cobrarCliente}
          onClose={() => setCobrarCliente(null)}
          onPaid={(updated) => {
            setCustomers(
              customers.map((c) =>
                c.id === updated.id
                  ? { ...updated, lastPurchase: formatLastPurchase(updated) }
                  : c,
              ),
            );
            setCobrarCliente(null);
          }}
        />
      )}
      {verCliente && (
        <ClientDetailModal
          customer={verCliente}
          onClose={() => setVerCliente(null)}
        />
      )}
    </div>
  );
};

export default Clientes;
