const LowStockTable = ({ products }) => {
  return (
    <div className="low-stock">
      <h3>Stock bajo — reponer pronto</h3>
      <p className="low-stock-subtitle">Estos productos se están acabando</p>
      <table>
        <thead>
          <tr>
            <th>PRODUCTO</th>
            <th>CATEGORÍA</th>
            <th>STOCK</th>
            <th>PRECIO</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>
                <span className="stock-pill">{product.stock}</span>
              </td>
              <td>${product.price}</td>
              <td>
                <button
                  className="order-more-button"
                  onClick={() => console.log("Pedir más:", product.name)}
                >
                  Pedir más
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LowStockTable;
