import FiadoBadge from "./FiadoBadge";

const ClientTable = ({ clients, onCollect, onView }) => {
  return (
    <table className="client-table">
      <thead>
        <tr>
          <th>CLIENTE</th>
          <th>ÚLTIMA COMPRA</th>
          <th>TOTAL COMPRAS</th>
          <th>FIADO</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => (
          <tr key={client.id}>
            <td>{client.name}</td>
            <td>{client.lastPurchase}</td>
            <td>${client.total.toLocaleString("es-MX")}</td>
            <td>
              <FiadoBadge fiado={client.fiado} />
            </td>
            <td>
              <button className="collect-button" onClick={() => onCollect(client)}>
                Cobrar
              </button>
              <button className="view-button" onClick={() => onView(client)}>
                Ver
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ClientTable;
