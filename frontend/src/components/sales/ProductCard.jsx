import './ProductCard.css'

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <div className="product-bottom">
        <p className="product-price">${product.price}{product.unit ? ` ${product.unit}` : ''}</p>
        <button className="add-button" onClick={() => onAddToCart(product)}>
          + Agregar
        </button>
      </div>
    </div>
  )
}

export default ProductCard
