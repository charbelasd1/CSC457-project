import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.jsx'
import { useFavorites } from '../contexts/useFavorites.js'

export default function ProductCard({ p }) {
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()

  const fav = isFavorite(p.id)

  return (
    <div className="card product-card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3 style={{margin:0}}>{p.name}</h3>
        <div style={{display:'flex', alignItems:'center', gap:8}}>
          <button 
            className={`icon-btn ${fav ? 'icon-btn-active' : ''}`}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            onClick={() => toggleFavorite(p)}
            title={fav ? 'Favorited' : 'Add to favorites'}
          >
            {fav ? '❤️' : '🤍'}
          </button>
          <span className="badge">#{p.id}</span>
        </div>
      </div>
      <p className="help" style={{margin:'6px 0 12px'}}>Category: {p.category}</p>
      <p style={{margin:'6px 0'}}>Price: <strong>${p.price}</strong></p>
      <p style={{margin:'6px 0'}}>In Stock: <strong>{p.inStock ? 'Yes' : 'No'}</strong></p>
      <div style={{display:'flex', gap:8, flexWrap:'wrap', margin:'8px 0 12px'}}>
        {p.tags?.map((t, i) => <span key={i} className="badge">{t}</span>)}
      </div>
      <div style={{display:'flex', gap:8}}>
        <Link className="btn btn-ghost" to={`/products/${p.id}`}>Details</Link>
        <button 
          className="btn btn-primary"
          onClick={() => addItem(p)}
          disabled={!p.inStock}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}