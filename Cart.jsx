import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'
import { Link } from 'react-router-dom'
import '../styles/Cart.css'

function Cart() {
  const { cartItems, getTotalPrice, clearCart } = useCart()

  const handleCheckout = () => {
    alert('Checkout functionality would be implemented here!')
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <span className="empty-cart-icon">🛒</span>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <Link to="/products" className="shop-now-btn">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items-section">
              <div className="cart-header">
                <h2>Cart Items ({cartItems.length})</h2>
                <button className="clear-cart-btn" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>

              <div className="cart-items-list">
                {cartItems.map(item => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>
              
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{getTotalPrice().toLocaleString('en-IN')}</span>
              </div>

              <div className="summary-row">
                <span>Shipping:</span>
                <span className="free-shipping">FREE</span>
              </div>

              <div className="summary-row">
                <span>Tax (18% GST):</span>
                <span>₹{(getTotalPrice() * 0.18).toLocaleString('en-IN')}</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row total">
                <span>Total:</span>
                <span>₹{(getTotalPrice() * 1.18).toLocaleString('en-IN')}</span>
              </div>

              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>

              <Link to="/products" className="continue-shopping">
                ← Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart