const TopProducts = ({ products }) => {
  return (
    <div className="top-products">
      <h3>Lo más vendido</h3>
      {products.map((product, i) => (
        <div key={product.id} className="top-product-row">
          <div>
            <p className="top-product-name">{i + 1}. {product.name}</p>
            <p className="top-product-sold">{product.soldText}</p>
          </div>
          <span className="top-product-total">${product.total.toLocaleString("es-MX")}</span>
        </div>
      ))}
    </div>
  );
};

export default TopProducts;
