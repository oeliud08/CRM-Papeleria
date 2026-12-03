import './ProductCard.css'

const ProductCard = ({ product, onAddToCart }) => {
  return(
    <div className="product-card">
      <h3>{product.name}</h3>
      <p className="product-price">${product.price}</p>
      <button className="add-button" onClick={() => onAddToCart(product)}>
        + Agregar
      </button>
    </div>
  )
}
export default ProductCard;