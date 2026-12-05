const ProductRow = ({ product, onEdit, onDelete }) => {
  return (
    <tr>
      <td>{product.name}</td>
      <td>{product.category}</td>
      <td>${product.price}</td>
      <td>${product.cost}</td>
      <td>
        <span className={product.stock <= 5 ? "stock-badge low" : "stock-badge ok"}>
          {product.stock}
        </span>
      </td>
      <td>
        <button className="edit-button" onClick={() => onEdit(product)}>
          Editar
        </button>
        <button className="delete-button" onClick={() => onDelete(product)}>
          Eliminar
        </button>
      </td>
    </tr>
  );
};

export default ProductRow;
