import { useState } from 'react'
import '../styles/Profile.css'

function Profile() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })

  // Mock orders data
  const orders = [
    {
      id: 1,
      date: '2024-01-15',
      total: 25497,
      status: 'Delivered',
      items: 3
    },
    {
      id: 2,
      date: '2024-01-20',
      total: 13598,
      status: 'Shipped',
      items: 2
    },
    {
      id: 3,
      date: '2024-01-25',
      total: 6799,
      status: 'Processing',
      items: 1
    }
  ]

  const handleLogin = (e) => {
    e.preventDefault()
    // Mock login - in real app, this would call an API
    if (loginForm.email && loginForm.password) {
      setIsLoggedIn(true)
      alert('Login successful!')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setLoginForm({ email: '', password: '' })
  }

  return (
    <div className="profile-page">
      <div className="container">
        {!isLoggedIn ? (
          <div className="login-section">
            <div className="login-card">
              <h1>Welcome Back!</h1>
              <p className="login-subtitle">Login to access your account</p>

              <form className="login-form" onSubmit={handleLogin}>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    required
                  />
                </div>

                <button type="submit" className="login-btn">
                  Login
                </button>

                <p className="signup-link">
                  Don't have an account? <a href="#">Sign up</a>
                </p>
              </form>
            </div>
          </div>
        ) : (
          <div className="profile-content">
            <div className="profile-header">
              <div className="profile-info">
                <div className="profile-avatar">👤</div>
                <div>
                  <h1>John Doe</h1>
                  <p>{loginForm.email}</p>
                </div>
              </div>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>

            <div className="profile-sections">
              <div className="section-card">
                <h2>Account Details</h2>
                <div className="detail-row">
                  <span className="detail-label">Name:</span>
                  <span className="detail-value">John Doe</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{loginForm.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">+91 98765 43210</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Member Since:</span>
                  <span className="detail-value">January 2024</span>
                </div>
                <button className="edit-btn">Edit Profile</button>
              </div>

              <div className="section-card">
                <h2>Order History</h2>
                <div className="orders-list">
                  {orders.map(order => (
                    <div key={order.id} className="order-card">
                      <div className="order-header">
                        <span className="order-id">Order #{order.id}</span>
                        <span className={`order-status status-${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="order-details">
                        <span>📅 {order.date}</span>
                        <span>📦 {order.items} items</span>
                        <span className="order-total">₹{order.total.toLocaleString('en-IN')}</span>
                      </div>
                      <button className="view-order-btn">View Details</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile