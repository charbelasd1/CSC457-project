/**
 * Import necessary dependencies for product details page
 */
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux' // Redux hooks
import { Link, useNavigate, useParams } from 'react-router-dom' // Routing hooks
import ConfirmDialog from '../components/ConfirmDialog.jsx' // Confirmation dialog component
import Loading from '../components/Loading.jsx' // Loading indicator component
import { deleteProduct, fetchProductById } from '../features/products/productsSlice.js' // Redux actions
import { useCart } from '../contexts/CartContext.jsx' // Cart context hook
import { useFavorites } from '../contexts/useFavorites.js' // Favorites context hook

/**
 * ProductDetails Component
 * 
 * Displays detailed information about a single product.
 * Allows users to add to cart, favorite, or delete the product.
 * 
 * @returns {JSX.Element} The product details page
 */
export default function ProductDetails() {
  // Get product ID from URL parameters
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  // Get product data, loading status, and error state from Redux
  const { selected, status, error } = useSelector(s => s.products)
  // State for delete confirmation dialog
  const [askDel, setAskDel] = useState(false)
  // Get cart and favorites functionality from contexts
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()

  // Fetch product data when component mounts or ID changes
  useEffect(() => { dispatch(fetchProductById(id)) }, [dispatch, id])

  // Show loading state while fetching product
  if (status === 'loading' || !selected) return (
    <div className="container">
      <Loading label="Loading product..." />
    </div>
  )
  // Show error message if fetch failed
  if (status === 'failed') return (
    <div className="container"><div className="error">{error}</div></div>
  )

  // Check if product is in favorites
  const fav = isFavorite(selected.id)
  // Use fallback image if product has no image
  const imageSrc = selected.image || 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=800&auto=format&fit=crop'

  return (
    <div className="container">
      <div className="card">
        {/* Product header with name and ID */}
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h2 style={{marginTop:0}}>{selected.name}</h2>
          <span className="badge">#{selected.id}</span>
        </div>

        {/* Two-column layout for product details */}
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, alignItems:'start', marginTop:12}}>
          {/* Left column - Product image */}
          <div>
            <img src={imageSrc} alt={selected.name} style={{width:'100%', borderRadius:8, objectFit:'cover'}} />
            <div className="help" style={{marginTop:8}}>Image is loaded directly by link.</div>
          </div>
          {/* Right column - Product information */}
          <div>
            {/* Product details table */}
            <table className="table">
              <tbody>
                <tr><th style={{width:160}}>Category</th><td>{selected.category}</td></tr>
                <tr><th>Brand</th><td>{selected.brand || '—'}</td></tr>
                <tr><th>Price</th><td>${selected.price}</td></tr>
                <tr><th>In Stock</th><td>{selected.inStock ? 'Yes' : 'No'}</td></tr>
                <tr><th>Tags</th><td>{selected.tags?.join(', ')}</td></tr>
                <tr><th>Created At</th><td><span className="kbd">{selected.createdAt}</span></td></tr>
              </tbody>
            </table>

            {/* Action buttons */}
            <div style={{display:'flex', gap:8}}>
              {/* Toggle favorite button */}
              <button 
                className="btn btn-secondary"
                onClick={() => toggleFavorite(selected)}
                title={fav ? 'Remove from favorites' : 'Add to favorites'}
              >
                {fav ? '❤️ Favorited' : '🤍 Add to Favorites'}
              </button>
              {/* Add to cart button - disabled if out of stock */}
              <button 
                className="btn btn-primary"
                onClick={() => addItem(selected)}
                disabled={!selected.inStock}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation dialog for product deletion */}
      {askDel && (
        <div style={{marginTop:12}}>
          <ConfirmDialog
            title="Delete Product"
            message={`Are you sure you want to delete "${selected.name}"? This action cannot be undone.`}
            onConfirm={async () => {
              await dispatch(deleteProduct(selected.id))
              navigate('/products') // Redirect to products list after deletion
            }}
            onCancel={() => setAskDel(false)}
          />
        </div>
      )}
    </div>
  )
}