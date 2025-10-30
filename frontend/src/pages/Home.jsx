// Import Link for navigation between routes
import { Link } from 'react-router-dom'
// Import React hooks for state and side effects
import { useEffect, useState } from 'react'

// Helper function to map product categories to emoji icons
const getCategoryIcon = (category) => {
  // Map of category names to their corresponding emoji icons
  const icons = {
    'Smartphones': '📱',
    'Laptops': '💻',
    'Audio': '🎧',
    'Wearables': '⌚',
    'Tablets': '📱',
    'Gaming': '🎮'
  }
  return icons[category] || '🔍' // Default icon if category not found
}

// Home page component - Main landing page of the application
export default function Home() {
  // State for featured products to display in the hero section
  const [featuredProducts, setFeaturedProducts] = useState([])
  // State for overall product statistics
  const [stats, setStats] = useState({ totalProducts: 0, categories: 0, inStock: 0 })
  // State for category-specific statistics
  const [categoryStats, setCategoryStats] = useState([])
  // State for all products data
  const [products, setProducts] = useState([])
  // State for tracking category being edited
  const [editingCategory, setEditingCategory] = useState(null)
  // State for custom category icon overrides
  const [iconOverrides, setIconOverrides] = useState({})
  // State for edit modal visibility
  const [showEditModal, setShowEditModal] = useState(false)

  // Function to fetch products from the API
  const fetchProducts = () => {
    fetch('http://localhost:4000/products')
      .then(res => res.json())
      .then(data => {
        // Store all products
        setProducts(data)
        // Filter featured products for hero section
        const featured = data.filter(product => product.featured).slice(0, 3)
        setFeaturedProducts(featured)
        
        // Calculate overall statistics
        const categories = [...new Set(data.map(p => p.category))].length
        const inStock = data.filter(p => p.inStock).length
        setStats({ totalProducts: data.length, categories, inStock })
        
        // Calculate category-specific statistics
        const categoryMap = data.reduce((acc, product) => {
          if (!acc[product.category]) {
            acc[product.category] = {
              name: product.category,
              count: 0,
              icon: iconOverrides[product.category] || getCategoryIcon(product.category)
            }
          }
          acc[product.category].count += 1
          return acc
        }, {})
        
        // Update category stats state with calculated values
        setCategoryStats(Object.values(categoryMap))
      })
      .catch(err => console.error('Error fetching data:', err))
  }

  // Fetch products when component mounts
  useEffect(() => {
    fetchProducts()
  }, [])
  
  // Handler for initiating category edit - opens modal with category data
  const handleEditCategory = (category) => {
    // Set editing state with current values and original name for reference
    setEditingCategory({ name: category.name, icon: category.icon, originalName: category.name })
    // Show the edit modal
    setShowEditModal(true)
  }
  
  // Handler for submitting category updates
  const handleUpdateCategory = (e) => {
    e.preventDefault()
    
    // Find all products with the old category name that need updating
    const productsToUpdate = products.filter(p => p.category === editingCategory.originalName)
    
    // Create array of promises to update each affected product
    const updatePromises = productsToUpdate.map(product => {
      return fetch(`http://localhost:4000/products/${product.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...product,
          category: editingCategory.name // Update with new category name
        })
      })
    })
    
    // Wait for all updates to complete
    Promise.all(updatePromises)
      .then(() => {
        // Update icon overrides map with new category name
        setIconOverrides(prev => {
          const next = { ...prev }
          delete next[editingCategory.originalName] // Remove old category
          next[editingCategory.name] = editingCategory.icon // Add new category
          return next
        })
        setShowEditModal(false) // Close modal
        fetchProducts() // Refresh data to show updates
      })
      .catch(err => console.error('Error updating products:', err))
  }
  
  // Handler for deleting a category
  const handleDeleteCategory = (categoryName) => {
    if (window.confirm(`Are you sure you want to delete the ${categoryName} category? This will delete all products in this category.`)) {
      // Find all products in this category
      const productsToDelete = products.filter(p => p.category === categoryName)
      
      // Delete each product
      const deletePromises = productsToDelete.map(product => {
        return fetch(`http://localhost:4000/products/${product.id}`, {
          method: 'DELETE'
        })
      })
      
      Promise.all(deletePromises)
        .then(() => {
          fetchProducts() // Refresh data
        })
        .catch(err => console.error('Error deleting products:', err))
    }
  }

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
              <div key={product.id} className="product-card">
                <Link to={`/products/${product.id}`} className="block">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                  />
                </Link>
                <div className="product-content">
                  <Link to={`/products/${product.id}`} className="product-title">{product.name}</Link>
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
              </div>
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
        <div className="grid">
          {categoryStats.map(category => (
            <div key={category.name} className="card">
              <div style={{ display: 'grid', gridTemplateColumns: '36px 1fr auto', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontSize: '28px' }}>{category.icon}</div>
                <div>
                  <Link to={`/products?category=${category.name}`} className="font-semibold">
                    {category.name}
                  </Link>
                  <p className="text-sm text-secondary" style={{ marginTop: 4 }}>
                    {category.count} {category.count === 1 ? 'product' : 'products'}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      handleEditCategory(category);
                    }}
                    className="btn btn-ghost btn-sm"
                    title="Edit category"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      handleDeleteCategory(category.name);
                    }}
                    className="btn btn-danger btn-sm"
                    title="Delete category"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Edit Category Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="card" style={{ width: 420 }}>
            <h3 className="text-xl font-bold mb-4">Edit Category</h3>
            {editingCategory && (
              <form onSubmit={handleUpdateCategory}>
                <div className="mb-4">
                  <label className="label">Category Name</label>
                  <input 
                    type="text" 
                    className="input"
                    value={editingCategory.name}
                    onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="label">Icon</label>
                  <input 
                    type="text" 
                    className="input"
                    value={editingCategory.icon}
                    onChange={(e) => setEditingCategory({ ...editingCategory, icon: e.target.value })}
                    required
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setShowEditModal(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="btn btn-primary"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}