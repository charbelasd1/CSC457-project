import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Loading from '../components/Loading.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { fetchProducts } from '../features/products/productsSlice.js'

export default function ProductsList() {
  const dispatch = useDispatch()
  const { items, status, error } = useSelector(s => s.products)
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [brand, setBrand] = useState('')
  const [stock, setStock] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  useEffect(() => { dispatch(fetchProducts()) }, [dispatch])

  const categories = useMemo(() => Array.from(new Set(items.map(i => i.category))), [items])
  const brands = useMemo(() => Array.from(new Set(items.map(i => i.brand).filter(Boolean))), [items])

  const filtered = useMemo(() => {
    return items.filter(i => {
      const byQ = i.name.toLowerCase().includes(q.toLowerCase())
      const byCat = !cat || i.category === cat
      const byBrand = !brand || i.brand === brand
      const byStock = !stock || (stock === 'in' ? i.inStock : !i.inStock)
      const byMin = !minPrice || i.price >= Number(minPrice)
      const byMax = !maxPrice || i.price <= Number(maxPrice)
      return byQ && byCat && byBrand && byStock && byMin && byMax
    })
  }, [items, q, cat, brand, stock, minPrice, maxPrice])

  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>Products</h2>
        <div className="row" style={{marginBottom:12}}>
          <input className="input" placeholder="Search by name..." value={q} onChange={e => setQ(e.target.value)} />
          <div className="row" style={{gap:12}}>
            <select className="select" value={cat} onChange={e => setCat(e.target.value)}>
              <option value="">All categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="select" value={brand} onChange={e => setBrand(e.target.value)}>
              <option value="">All brands</option>
              {brands.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <select className="select" value={stock} onChange={e => setStock(e.target.value)}>
              <option value="">Stock: All</option>
              <option value="in">In Stock</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>
        </div>

        <div className="row" style={{gap:12, marginBottom:12}}>
          <input className="input" type="number" placeholder="Min price" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          <input className="input" type="number" placeholder="Max price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
        </div>

        {status === 'loading' && <Loading label="Loading products..." />}
        {status === 'failed' && <div className="error">{error}</div>}

        <div className="grid" style={{marginTop:12}}>
          {filtered.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </div>
  )
}