import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3>SHOPPERSSPOT</h3>
          <p>Premium products for modern lifestyles.</p>
          <div className="social-icons">
            <a href="#">📘</a>
            <a href="#">📷</a>
            <a href="#">🐦</a>
            <a href="#">💼</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>SHOP</h4>
          <ul>
            <li><a href="/products">All Products</a></li>
            <li><a href="/products?category=Electronics">Electronics</a></li>
            <li><a href="/products?category=Fashion">Fashion</a></li>
            <li><a href="/products?category=Daily Use">Daily Use</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>CUSTOMER CARE</h4>
          <ul>
            <li><a href="/profile">My Account</a></li>
            <li><a href="/cart">Shopping Cart</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>CONTACT</h4>
          <ul>
            <li>📧 support@shoppersspot.com</li>
            <li>📞 +91 98765 43210</li>
            <li>📍 Mumbai, India</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 ShoppersSpot. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer