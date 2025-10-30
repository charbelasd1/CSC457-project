/**
 * Import necessary dependencies for products list page
 */
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux' // Redux hooks
import Loading from '../components/Loading.jsx' // Loading indicator component
import ProductCard from '../components/ProductCard.jsx' // Product card component
import { fetchProducts } from '../features/products/productsSlice.js' // Redux action

/**
 * ProductsList Component
 * 
 * Displays a filterable, searchable list of all products.
 * Includes filters for name, category, brand, stock status, and price range.
 * 
 * @returns {JSX.Element} The products list page
 */
export default function ProductsList() {
  const dispatch = useDispatch() // Redux dispatch function
  const { items, status, error } = useSelector(s => s.products) // Get products data from Redux store
  
  // State for filter controls
  const [q, setQ] = useState('') // Search query
  const [cat, setCat] = useState('') // Category filter
  const [brand, setBrand] = useState('') // Brand filter
  const [stock, setStock] = useState('') // Stock status filter
  const [minPrice, setMinPrice] = useState('') // Minimum price filter
  const [maxPrice, setMaxPrice] = useState('') // Maximum price filter

  // Fetch products when component mounts
  useEffect(() => { dispatch(fetchProducts()) }, [dispatch])

  // Extract unique categories from products for filter dropdown
  const categories = useMemo(() => Array.from(new Set(items.map(i => i.category))), [items])
  // Extract unique brands from products for filter dropdown (filter out null/undefined values)
  const brands = useMemo(() => Array.from(new Set(items.map(i => i.brand).filter(Boolean))), [items])

  // Filter products based on all active filters
  const filtered = useMemo(() => {
    return items.filter(i => {
      const byQ = i.name.toLowerCase().includes(q.toLowerCase()) // Filter by name search
      const byCat = !cat || i.category === cat // Filter by selected category
      const byBrand = !brand || i.brand === brand // Filter by selected brand
      const byStock = !stock || (stock === 'in' ? i.inStock : !i.inStock) // Filter by stock status
      const byMin = !minPrice || i.price >= Number(minPrice) // Filter by minimum price
      const byMax = !maxPrice || i.price <= Number(maxPrice) // Filter by maximum price
      return byQ && byCat && byBrand && byStock && byMin && byMax // Product must match all active filters
    })
  }, [items, q, cat, brand, stock, minPrice, maxPrice])

  // Render the products list with filters and results
  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>Products</h2>
        {/* Search and filter controls */}
        <div className="row" style={{marginBottom:12}}>
          {/* Text search input */}
          <input className="input" placeholder="Search by name..." value={q} onChange={e => setQ(e.target.value)} />
          <div className="row" style={{gap:12}}>
            {/* Category filter dropdown */}
            <select className="select" value={cat} onChange={e => setCat(e.target.value)}>
              <option value="">All categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {/* Brand filter dropdown */}
            <select className="select" value={brand} onChange={e => setBrand(e.target.value)}>
              <option value="">All brands</option>
              {brands.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            {/* Stock status filter dropdown */}
            <select className="select" value={stock} onChange={e => setStock(e.target.value)}>
              <option value="">Stock: All</option>
              <option value="in">In Stock</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>
        </div>

        {/* Price range filter controls */}
        <div className="row" style={{gap:12, marginBottom:12}}>
          <input className="input" type="number" placeholder="Min price" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          <input className="input" type="number" placeholder="Max price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
        </div>

        {/* Loading and error states */}
        {status === 'loading' && <Loading label="Loading products..." />}
        {status === 'failed' && <div className="error">{error}</div>}

        {/* Product grid - displays filtered products using ProductCard component */}
        <div className="grid" style={{marginTop:12}}>
          {filtered.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </div>
  )
}