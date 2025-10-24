import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [stats, setStats] = useState({ totalProducts: 0, categories: 0, inStock: 0 })

  useEffect(() => {
    // Fetch featured products and stats
    fetch('http://localhost:4000/products')
      .then(res => res.json())
      .then(data => {
        const featured = data.filter(product => product.featured).slice(0, 3)
        setFeaturedProducts(featured)
        
        const categories = [...new Set(data.map(p => p.category))].length
        const inStock = data.filter(p => p.inStock).length
        setStats({ totalProducts: data.length, categories, inStock })
      })
      .catch(err => console.error('Error fetching data:', err))
  }, [])

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="text-center mb-16 fade-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">
            Welcome to <span style={{color: 'var(--primary)'}}>ISHTARI E</span> ✨
          </h1>
          <p className="text-lg text-secondary mb-6 max-w-2xl mx-auto">
            Smart tech, honest guidance. From everyday essentials to premium gear, 
            we help you choose confidently and enjoy technology that fits your life.
          </p>
          <div className="flex gap-4 justify-center">
            <Link className="btn btn-primary btn-lg" to="/products">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v10z"/>
              </svg>
              Explore Products
            </Link>
            <Link className="btn btn-secondary btn-lg" to="/about">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-3 gap-6 mb-16">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary mb-2">{stats.totalProducts}</div>
          <div className="text-secondary">Total Products</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary mb-2">{stats.categories}</div>
          <div className="text-secondary">Categories</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary mb-2">{stats.inStock}</div>
          <div className="text-secondary">In Stock</div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Featured Products</h2>
            <p className="text-secondary">Handpicked selections from our premium collection</p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {featuredProducts.map(product => (
              <Link key={product.id} to={`/products/${product.id}`} className="product-card">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="product-image"
                />
                <div className="product-content">
                  <h3 className="product-title">{product.name}</h3>
                  <div className="product-price">${product.price}</div>
                  <p className="product-description">
                    {product.description.substring(0, 100)}...
                  </p>
                  <div className="product-meta">
                    <div className="rating">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <span>{product.rating}</span>
                      <span className="text-muted">({product.reviewCount})</span>
                    </div>
                    <span className={`stock-badge ${product.inStock ? 'stock-in' : 'stock-out'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Categories Section */}
      <section className="mb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Shop by Category</h2>
          <p className="text-secondary">Find exactly what you're looking for</p>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { name: 'Smartphones', icon: '📱', count: '3 products' },
            { name: 'Laptops', icon: '💻', count: '2 products' },
            { name: 'Audio', icon: '🎧', count: '2 products' },
            { name: 'Wearables', icon: '⌚', count: '1 product' }
          ].map(category => (
            <Link 
              key={category.name} 
              to={`/products?category=${category.name}`}
              className="card text-center"
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <h3 className="font-semibold mb-1">{category.name}</h3>
              <p className="text-sm text-secondary">{category.count}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}