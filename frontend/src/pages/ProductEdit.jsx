/**
 * Import necessary dependencies for product editing
 */
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux' // Redux hooks
import { useNavigate, useParams } from 'react-router-dom' // Routing hooks
import { fetchProductById, updateProduct } from '../features/products/productsSlice.js' // Redux actions

/**
 * ProductEdit Component
 * 
 * Allows editing of an existing product's details.
 * Fetches product data, populates a form, and handles updates.
 * 
 * @returns {JSX.Element} The product edit form
 */
export default function ProductEdit() {
  // Get product ID from URL parameters
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  // Get product data, loading status, and error state from Redux
  const { selected, status, error } = useSelector(s => s.products)

  // Form state with default empty values
  const [form, setForm] = useState({ name: '', price: '', inStock: true, category: '', tags: '', image: '', brand: '' })
  // Validation errors state
  const [errors, setErrors] = useState({})

  // Fetch product data when component mounts or ID changes
  useEffect(() => { dispatch(fetchProductById(id)) }, [dispatch, id])

  // Populate form with product data when it's loaded
  useEffect(() => {
    if (selected) {
      setForm({
        name: selected.name,
        price: String(selected.price), // Convert number to string for input field
        inStock: selected.inStock,
        category: selected.category,
        tags: (selected.tags || []).join(', '), // Convert array to comma-separated string
        image: selected.image || '',
        brand: selected.brand || ''
      })
    }
  }, [selected])

  /**
   * Validates form input values
   * 
   * @param {Object} values - The form values to validate
   * @returns {Object} An object containing validation errors (if any)
   */
  function validate(values) {
    const e = {}
    if (!values.name.trim()) e.name = 'Name is required'
    if (values.price === '' || isNaN(Number(values.price))) e.price = 'Price must be a number'
    if (!values.category.trim()) e.category = 'Category is required'
    return e
  }

  /**
   * Handles form input changes
   * Special handling for checkbox inputs vs text inputs
   * 
   * @param {Event} ev - The change event
   */
  function handleChange(ev) {
    const { name, value, type, checked } = ev.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  /**
   * Handles form submission
   * Validates input, formats data, and dispatches the updateProduct action
   * Navigates to product details on success
   * 
   * @param {Event} ev - The submit event
   */
  async function handleSubmit(ev) {
    ev.preventDefault()
    // Validate form and return early if there are errors
    const e = validate(form)
    setErrors(e)
    if (Object.keys(e).length > 0) return

    // Format the payload for API submission
    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      inStock: Boolean(form.inStock),
      category: form.category.trim(),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean), // Convert comma-separated string to array
      image: form.image.trim() || undefined, // Use undefined for empty optional fields
      brand: form.brand.trim() || undefined
    }

    // Dispatch the update action and navigate on success
    const res = await dispatch(updateProduct({ id, data: payload }))
    if (!res.error) navigate(`/products/${id}`)
  }

  // Show loading state while fetching product
  if (status === 'loading' && !selected) {
    return <div className="container"><div className="card">Loading...</div></div>
  }

  // Render edit form once product data is loaded
  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>Edit Product</h2>
        {/* Form with custom validation */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Product name field - required */}
          <label className="label" htmlFor="name">Name</label>
          <input id="name" name="name" className="input" value={form.name} onChange={handleChange} />
          {errors.name && <div className="error">{errors.name}</div>}

          {/* Price and stock status in a row layout */}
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

          {/* Category field - required */}
          <label className="label" htmlFor="category" style={{marginTop:12}}>Category</label>
          <input id="category" name="category" className="input" value={form.category} onChange={handleChange} />
          {errors.category && <div className="error">{errors.category}</div>}

          {/* Optional brand field */}
          <label className="label" htmlFor="brand" style={{marginTop:12}}>Brand (optional)</label>
          <input id="brand" name="brand" className="input" value={form.brand} onChange={handleChange} />

          {/* Optional image URL field */}
          <label className="label" htmlFor="image" style={{marginTop:12}}>Image URL (optional)</label>
          <input id="image" name="image" className="input" value={form.image} onChange={handleChange} />
          <div className="help">Paste a direct link to the product image.</div>

          {/* Tags field */}
          <label className="label" htmlFor="tags" style={{marginTop:12}}>Tags (comma separated)</label>
          <input id="tags" name="tags" className="input" value={form.tags} onChange={handleChange} />

          {/* Submit button with loading state */}
          <div style={{marginTop:16, display:'flex', gap:8}}>
            <button className="btn btn-primary" type="submit" disabled={status==='loading'}>
              {status==='loading' ? 'Saving...' : 'Save'}
            </button>
          </div>
          {/* Display API errors */}
          {error && <div className="error" style={{marginTop:8}}>{error}</div>}
        </form>
      </div>
    </div>
  )
}
