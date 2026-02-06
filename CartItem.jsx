import { useCart } from '../context/CartContext'
import '../styles/CartItem.css'

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1)
  }

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1)
    } else {
      removeFromCart(item.id)
    }
  }

  const handleRemove = () => {
    removeFromCart(item.id)
  }

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      
      <div className="cart-item-details">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-category">{item.category}</p>
        <p className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</p>
      </div>

      <div className="cart-item-actions">
        <div className="quantity-controls">
          <button className="quantity-btn" onClick={handleDecrement}>−</button>
          <span className="quantity-display">{item.quantity}</span>
          <button className="quantity-btn" onClick={handleIncrement}>+</button>
        </div>

        <div className="cart-item-total">
          Total: ₹{(item.price * item.quantity).toLocaleString('en-IN')}
        </div>

        <button className="remove-btn" onClick={handleRemove}>
          🗑️ Remove
        </button>
      </div>
    </div>
  )
}

export default CartItem