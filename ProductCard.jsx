import { useCart } from '../context/CartContext'
import '../styles/ProductCard.css'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product)
    alert(`${product.name} added to cart!`)
  }

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />
        <span className="product-badge">{product.category}</span>
        <button className="quick-add" onClick={handleAddToCart}>
          QUICK ADD
        </button>
      </div>
      
      <div className="product-details">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
      </div>
    </div>
  )
}

export default ProductCard