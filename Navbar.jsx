import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Navbar.css";

function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery("");
    }
  };

  return (
    <>
      {/* Top Offer Bar */}
      <div className="top-banner">
        LIMITED TIME OFFER — FREE SHIPPING ABOVE ₹500 🚀
      </div>

      {/* Main Navbar */}
      <nav className="navbar">
        <div className="navbar-content container">
          {/* Logo */}
          <Link to="/" className="logo">
            SHOPPERSSPOT
          </Link>

          {/* Navigation Links */}
          <div className="nav-links">
            <Link to="/products" className="nav-link">ALL PRODUCTS</Link>
            <Link to="/products?category=Electronics" className="nav-link">ELECTRONICS</Link>
            <Link to="/products?category=Fashion" className="nav-link">FASHION</Link>
            <Link to="/products?category=Daily Use" className="nav-link">DAILY USE</Link>
          </div>

          {/* Right Icons */}
          <div className="nav-right">
            {/* Search */}
            <form className="search-form" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            {/* Profile */}
            <div className="nav-icon profile-wrapper">
  <span className="icon-circle">⦿</span>

  <div className="profile-dropdown">
    <Link to="/profile" className="dropdown-item">Login</Link>
    <Link to="/orders" className="dropdown-item">Orders</Link>
    <div className="dropdown-item">Logout</div>
  </div>
</div>


            {/* Cart */}
            <Link to="/cart" className="nav-icon cart-btn">
              <span className="icon-bag">🛍</span>
              {getTotalItems() > 0 && (
                <span className="cart-badge">{getTotalItems()}</span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
