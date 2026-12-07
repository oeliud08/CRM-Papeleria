import FiadoBadge from "./FiadoBadge";
import "../../pages/Clientes.css";

const ClientTable = ({ clients, onCollect, onView }) => {
  return (
    <table className="client-table">
      <thead>
        <tr>
          <th>CLIENTE</th>
          <th>TELÉFONO</th>
          <th>ÚLTIMA COMPRA</th>
          <th>FIADO</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => (
          <tr key={client.id}>
            <td>{client.name}</td>
            <td>{client.phone || "—"}</td>
            <td>{client.lastPurchase}</td>
            <td>
              <FiadoBadge fiado={client.fiado} />
            </td>
            <td>
              {(client.fiado || 0) > 0 ? (
                <button className="collect-button" onClick={() => onCollect(client)}>
                  Cobrar
                </button>
              ) : (
                <button className="view-button" onClick={() => onView(client)}>
                  Ver
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ClientTable;