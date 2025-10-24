import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchProductById, updateProduct } from '../features/products/productsSlice.js'

export default function ProductEdit() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { selected, status, error } = useSelector(s => s.products)

  const [form, setForm] = useState({ name: '', price: '', inStock: true, category: '', tags: '', image: '', brand: '' })
  const [errors, setErrors] = useState({})

  useEffect(() => { dispatch(fetchProductById(id)) }, [dispatch, id])

  useEffect(() => {
    if (selected) {
      setForm({
        name: selected.name,
        price: String(selected.price),
        inStock: selected.inStock,
        category: selected.category,
        tags: (selected.tags || []).join(', '),
        image: selected.image || '',
        brand: selected.brand || ''
      })
    }
  }, [selected])

  function validate(values) {
    const e = {}
    if (!values.name.trim()) e.name = 'Name is required'
    if (values.price === '' || isNaN(Number(values.price))) e.price = 'Price must be a number'
    if (!values.category.trim()) e.category = 'Category is required'
    return e
  }

  function handleChange(ev) {
    const { name, value, type, checked } = ev.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    const e = validate(form)
    setErrors(e)
    if (Object.keys(e).length > 0) return

    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      inStock: Boolean(form.inStock),
      category: form.category.trim(),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      image: form.image.trim() || undefined,
      brand: form.brand.trim() || undefined
    }

    const res = await dispatch(updateProduct({ id, data: payload }))
    if (!res.error) navigate(`/products/${id}`)
  }

  if (status === 'loading' && !selected) {
    return <div className="container"><div className="card">Loading...</div></div>
  }

  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>Edit Product</h2>
        <form onSubmit={handleSubmit} noValidate>
          <label className="label" htmlFor="name">Name</label>
          <input id="name" name="name" className="input" value={form.name} onChange={handleChange} />
          {errors.name && <div className="error">{errors.name}</div>}

          <div className="row" style={{marginTop:12}}>
            <div>
              <label className="label" htmlFor="price">Price</label>
              <input id="price" name="price" className="input" value={form.price} onChange={handleChange} />
              {errors.price && <div className="error">{errors.price}</div>}
            </div>
            <div style={{display:'flex', alignItems:'flex-end'}}>
              <label className="label" style={{marginRight:8}}>In Stock</label>
              <input type="checkbox" name="inStock" checked={form.inStock} onChange={handleChange} />
            </div>
          </div>

          <label className="label" htmlFor="category" style={{marginTop:12}}>Category</label>
          <input id="category" name="category" className="input" value={form.category} onChange={handleChange} />
          {errors.category && <div className="error">{errors.category}</div>}

          <label className="label" htmlFor="brand" style={{marginTop:12}}>Brand (optional)</label>
          <input id="brand" name="brand" className="input" value={form.brand} onChange={handleChange} />

          <label className="label" htmlFor="image" style={{marginTop:12}}>Image URL (optional)</label>
          <input id="image" name="image" className="input" value={form.image} onChange={handleChange} />
          <div className="help">Paste a direct link to the product image.</div>

          <label className="label" htmlFor="tags" style={{marginTop:12}}>Tags (comma separated)</label>
          <input id="tags" name="tags" className="input" value={form.tags} onChange={handleChange} />

          <div style={{marginTop:16, display:'flex', gap:8}}>
            <button className="btn btn-primary" type="submit" disabled={status==='loading'}>
              {status==='loading' ? 'Saving...' : 'Save'}
            </button>
          </div>
          {error && <div className="error" style={{marginTop:8}}>{error}</div>}
        </form>
      </div>
    </div>
  )
}
