import { clients, clientsKpis } from "../services/clients";
import KpiCard from "../components/dashboard/KpiCard";
import ClientTable from "../components/clients/ClientTable";
import "./Clientes.css";

const Clientes = () => {
  return (
    <div className="clientes-page">
      <div className="clientes-header">
        <h1>Clientes</h1>
        <p>Clientes frecuentes y fiado por cobrar</p>
      </div>
      <div className="kpi-row">
        {clientsKpis.map((kpi) => (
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
        clients={clients}
        onCollect={(c) => console.log("Cobrar fiado:", c.name)}
        onView={(c) => console.log("Ver cliente:", c.name)}
      />
    </div>
  );
};

export default Clientes;
