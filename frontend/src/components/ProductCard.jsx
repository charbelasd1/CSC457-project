// Import React hooks for state management
import { useState } from 'react'
// Import Link for navigation between routes
import { Link } from 'react-router-dom'
// Import cart context hook for cart operations
import { useCart } from '../contexts/CartContext.jsx'
// Import favorites context hook for managing favorite products
import { useFavorites } from '../contexts/useFavorites.js'
// Import Redux dispatch hook for state actions
import { useDispatch } from 'react-redux'
// Import confirmation dialog component
import ConfirmDialog from './ConfirmDialog.jsx'
// Import product deletion action from Redux slice
import { deleteProduct } from '../features/products/productsSlice.js'

// ProductCard component - Displays a single product with actions
export default function ProductCard({ p }) {
  // Extract addItem function from cart context
  const { addItem } = useCart()
  // Extract favorite functions from favorites context
  const { isFavorite, toggleFavorite } = useFavorites()
  // Get Redux dispatch function for dispatching actions
  const dispatch = useDispatch()
  // State for delete confirmation dialog visibility
  const [askDel, setAskDel] = useState(false)

  // Check if current product is in favorites
  const fav = isFavorite(p.id)

  return (
    // Main product card container
    <div className="card product-card">
      {/* Header section with product name and favorite button */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        {/* Product name */}
        <h3 style={{margin:0}}>{p.name}</h3>
        {/* Actions container (favorite button and ID badge) */}
        <div style={{display:'flex', alignItems:'center', gap:8}}>
          {/* Favorite toggle button - changes appearance based on favorite status */}
          <button 
            className={`icon-btn ${fav ? 'icon-btn-active' : ''}`}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            onClick={() => toggleFavorite(p)}
            title={fav ? 'Favorited' : 'Add to favorites'}
          >
            {fav ? '❤️' : '🤍'}
          </button>
          {/* Product ID badge */}
          <span className="badge">#{p.id}</span>
        </div>
      </div>
      {/* Product category */}
      <p className="help" style={{margin:'6px 0 12px'}}>Category: {p.category}</p>
      {/* Product price */}
      <p style={{margin:'6px 0'}}>Price: <strong>${p.price}</strong></p>
      {/* Stock availability */}
      <p style={{margin:'6px 0'}}>In Stock: <strong>{p.inStock ? 'Yes' : 'No'}</strong></p>
      {/* Product tags section - maps through tags array if it exists */}
      <div style={{display:'flex', gap:8, flexWrap:'wrap', margin:'8px 0 12px'}}>
        {p.tags?.map((t, i) => <span key={i} className="badge">{t}</span>)}
      </div>
      {/* Action buttons container */}
      <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
        {/* Details button - navigates to product details page */}
        <Link className="btn btn-ghost" to={`/products/${p.id}`}>Details</Link>
        {/* Edit button - navigates to product edit page */}
        <Link className="btn btn-secondary" to={`/products/${p.id}/edit`}>Edit</Link>
        {/* Delete button - shows confirmation dialog */}
        <button 
          className="btn btn-danger"
          onClick={() => setAskDel(true)}
        >
          Delete
        </button>
        {/* Add to cart button - disabled if product is out of stock */}
        <button 
          className="btn btn-primary"
          onClick={() => addItem(p)}
          disabled={!p.inStock}
        >
          Add to Cart
        </button>
      </div>
      {/* Conditional rendering of delete confirmation dialog */}
      {askDel && (
        <div style={{marginTop:12}}>
          <ConfirmDialog
            title="Delete Product"
            message={`Are you sure you want to delete "${p.name}"? This action cannot be undone.`}
            onConfirm={async () => { await dispatch(deleteProduct(p.id)); setAskDel(false) }}
            onCancel={() => setAskDel(false)}
          />
        </div>
      )}
    </div>
  )
}