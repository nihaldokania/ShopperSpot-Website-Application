import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import HeroSlider from '../components/HeroSlider'
import '../styles/Home.css'

function Home() {
  const recommendedProducts = products.slice(0, 8)

  return (
    <div className="home">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Category Tiles */}
      <section className="category-tiles">
        <div className="container">
          <div className="tiles-grid">
            <Link to="/products?category=Electronics" className="tile tile-large">
              <img 
                src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800&h=600&fit=crop" 
                alt="Electronics" 
              />
              <div className="tile-overlay">
                <h3>ELECTRONICS</h3>
                <span>SHOP NOW →</span>
              </div>
            </Link>

            <Link to="/products?category=Fashion" className="tile">
              <img 
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=400&fit=crop" 
                alt="Fashion" 
              />
              <div className="tile-overlay">
                <h3>FASHION</h3>
                <span>SHOP NOW →</span>
              </div>
            </Link>

            <Link to="/products?category=Daily Use" className="tile">
              <img 
                src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600&h=400&fit=crop" 
                alt="Daily Use" 
              />
              <div className="tile-overlay">
                <h3>DAILY USE</h3>
                <span>SHOP NOW →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Recommended Products */}
      <section className="recommended-section">
        <div className="container">
          <div className="section-header">
            <h2>RECOMMENDED FOR YOU</h2>
            <Link to="/products" className="view-all">VIEW ALL →</Link>
          </div>
          
          <div className="product-grid">
            {recommendedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="features-bar">
        <div className="container">
          <div className="features-grid">
            <div className="feature">
              <span className="feature-icon">🚚</span>
              <div>
                <h4>FREE SHIPPING</h4>
                <p>On orders over ₹500</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">🔒</span>
              <div>
                <h4>SECURE PAYMENT</h4>
                <p>100% protected</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">↩️</span>
              <div>
                <h4>EASY RETURNS</h4>
                <p>30-day guarantee</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">💬</span>
              <div>
                <h4>24/7 SUPPORT</h4>
                <p>Always here to help</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home