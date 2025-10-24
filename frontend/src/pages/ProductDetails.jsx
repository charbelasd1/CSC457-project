import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import Loading from '../components/Loading.jsx'
import { deleteProduct, fetchProductById } from '../features/products/productsSlice.js'
import { useCart } from '../contexts/CartContext.jsx'
import { useFavorites } from '../contexts/useFavorites.js'

export default function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { selected, status, error } = useSelector(s => s.products)
  const [askDel, setAskDel] = useState(false)
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()

  useEffect(() => { dispatch(fetchProductById(id)) }, [dispatch, id])

  if (status === 'loading' || !selected) return (
    <div className="container">
      <Loading label="Loading product..." />
    </div>
  )
  if (status === 'failed') return (
    <div className="container"><div className="error">{error}</div></div>
  )

  const fav = isFavorite(selected.id)
  const imageSrc = selected.image || 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=800&auto=format&fit=crop'

  return (
    <div className="container">
      <div className="card">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h2 style={{marginTop:0}}>{selected.name}</h2>
          <span className="badge">#{selected.id}</span>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, alignItems:'start', marginTop:12}}>
          <div>
            <img src={imageSrc} alt={selected.name} style={{width:'100%', borderRadius:8, objectFit:'cover'}} />
            <div className="help" style={{marginTop:8}}>Image is loaded directly by link.</div>
          </div>
          <div>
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

            <div style={{display:'flex', gap:8}}>
              <button 
                className="btn btn-secondary"
                onClick={() => toggleFavorite(selected)}
                title={fav ? 'Remove from favorites' : 'Add to favorites'}
              >
                {fav ? '❤️ Favorited' : '🤍 Add to Favorites'}
              </button>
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

      {askDel && (
        <div style={{marginTop:12}}>
          <ConfirmDialog
            title="Delete Product"
            message={`Are you sure you want to delete "${selected.name}"? This action cannot be undone.`}
            onConfirm={async () => {
              await dispatch(deleteProduct(selected.id))
              navigate('/products')
            }}
            onCancel={() => setAskDel(false)}
          />
        </div>
      )}
    </div>
  )
}