import { useState, useEffect } from "react";
import { getCustomers } from "../services/api";
import KpiCard from "../components/dashboard/KpiCard";
import ClientTable from "../components/clients/ClientTable";
import "./Clientes.css";

const Clientes = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCustomers()
      .then(setCustomers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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
  const totalComprado = customers.reduce((s, c) => s + (c.total || 0), 0);

  const kpis = [
    { id: 1, label: "CLIENTES REGISTRADOS", value: String(customers.length), subtext: "Frecuentes" },
    { id: 2, label: "FIADO POR COBRAR", value: `$${fiadoTotal.toLocaleString("es-MX")}`, subtext: "Por cobrar", alert: fiadoTotal > 0 },
    { id: 3, label: "TOTAL COMPRADO", value: `$${totalComprado.toLocaleString("es-MX")}`, subtext: "En total" },
  ];

  const tableClients = customers.map((c) => ({
    ...c,
    lastPurchase: c.last_purchase || "Sin compras",
  }));

  return (
    <div className="clientes-page">
      <div className="clientes-header">
        <h1>Clientes</h1>
        <p>Clientes frecuentes y fiado por cobrar</p>
      </div>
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
        onCollect={(c) => console.log("Cobrar fiado:", c.name)}
        onView={(c) => console.log("Ver cliente:", c.name)}
      />
    </div>
  );
};

export default Clientes;
