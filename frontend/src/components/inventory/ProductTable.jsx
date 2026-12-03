import ProductRow from "./ProductRow";

const ProductTable = ({ products, onEdit }) => {
  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>PRODUCTO</th>
          <th>CATEGORÍA</th>
          <th>PRECIO</th>
          <th>COSTO</th>
          <th>STOCK</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <ProductRow key={product.id} product={product} onEdit={onEdit} />
        ))}
      </tbody>
    </table>
  );
};

export default ProductTable;
